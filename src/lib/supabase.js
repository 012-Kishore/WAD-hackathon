import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

function isValidHttpUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function createStorageAdapter() {
  const memoryStore = new Map();

  const readJson = (key, fallback) => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return memoryStore.has(key) ? memoryStore.get(key) : fallback;
    }
  };

  const writeJson = (key, value) => {
    memoryStore.set(key, value);
    try {
      if (value === null) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch {
      // Fallback to in-memory storage when localStorage is unavailable.
    }
  };

  return { readJson, writeJson };
}

function createLocalFallbackClient() {
  const USERS_KEY = 'budget_app_demo_users';
  const SESSION_KEY = 'budget_app_demo_session';
  const TABLE_KEY_PREFIX = 'budget_app_demo_table_';

  const { readJson, writeJson } = createStorageAdapter();
  const authListeners = new Set();

  const notifyAuthListeners = (event, session) => {
    authListeners.forEach((listener) => {
      try {
        listener(event, session);
      } catch (err) {
        console.error('Auth listener error:', err);
      }
    });
  };

  const sanitizeUser = (userRecord) => {
    if (!userRecord) return null;
    const { password: _password, ...publicUser } = userRecord;
    return publicUser;
  };

  const auth = {
    async getSession() {
      const session = readJson(SESSION_KEY, null);
      return { data: { session }, error: null };
    },

    async getUser() {
      const session = readJson(SESSION_KEY, null);
      return { data: { user: session?.user ?? null }, error: null };
    },

    async signUp({ email, password, options }) {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      if (!normalizedEmail || !password || password.length < 6) {
        return {
          data: { user: null, session: null },
          error: new Error('Valid email and password (min 6 characters) are required.'),
        };
      }

      const users = readJson(USERS_KEY, []);
      if (users.some((u) => u.email === normalizedEmail)) {
        return {
          data: { user: null, session: null },
          error: new Error('An account with this email already exists.'),
        };
      }

      const userRecord = {
        id: generateId(),
        email: normalizedEmail,
        password,
        user_metadata: {
          full_name: options?.data?.full_name || '',
        },
        created_at: new Date().toISOString(),
      };

      writeJson(USERS_KEY, [...users, userRecord]);

      const user = sanitizeUser(userRecord);
      const session = {
        access_token: 'local-demo-token',
        token_type: 'bearer',
        user,
      };

      writeJson(SESSION_KEY, session);
      notifyAuthListeners('SIGNED_IN', session);

      return { data: { user, session }, error: null };
    },

    async signInWithPassword({ email, password }) {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      const users = readJson(USERS_KEY, []);
      const matched = users.find(
        (u) => u.email === normalizedEmail && u.password === password
      );

      if (!matched) {
        return {
          data: { user: null, session: null },
          error: new Error('Invalid login credentials.'),
        };
      }

      const user = sanitizeUser(matched);
      const session = {
        access_token: 'local-demo-token',
        token_type: 'bearer',
        user,
      };

      writeJson(SESSION_KEY, session);
      notifyAuthListeners('SIGNED_IN', session);

      return { data: { user, session }, error: null };
    },

    async signOut() {
      writeJson(SESSION_KEY, null);
      notifyAuthListeners('SIGNED_OUT', null);
      return { error: null };
    },

    onAuthStateChange(callback) {
      authListeners.add(callback);
      return {
        data: {
          subscription: {
            unsubscribe: () => authListeners.delete(callback),
          },
        },
      };
    },
  };

  const from = (tableName) => {
    const tableKey = `${TABLE_KEY_PREFIX}${tableName}`;
    let operation = 'select';
    let payload = null;
    const filters = [];
    let orderBy = null;

    const execute = async () => {
      const rows = readJson(tableKey, []);

      if (operation === 'insert') {
        const incoming = (Array.isArray(payload) ? payload : [payload]).map((row) => ({
          ...row,
          id: row.id ?? generateId(),
          created_at: row.created_at ?? new Date().toISOString(),
        }));
        writeJson(tableKey, [...rows, ...incoming]);
        return { data: incoming, error: null };
      }

      const matchesFilters = (row) =>
        filters.every(({ column, value }) => row[column] === value);

      if (operation === 'delete') {
        const deleted = rows.filter(matchesFilters);
        const remaining = rows.filter((row) => !matchesFilters(row));
        writeJson(tableKey, remaining);
        return { data: deleted, error: null };
      }

      let result = rows.filter(matchesFilters);
      if (orderBy) {
        const { column, ascending } = orderBy;
        result = [...result].sort((a, b) => {
          const av = a[column];
          const bv = b[column];
          if (av === bv) {
            const ac = a.created_at || '';
            const bc = b.created_at || '';
            return ascending ? ac.localeCompare(bc) : bc.localeCompare(ac);
          }
          if (av == null) return ascending ? -1 : 1;
          if (bv == null) return ascending ? 1 : -1;
          if (typeof av === 'number' && typeof bv === 'number') {
            return ascending ? av - bv : bv - av;
          }
          const cmp = String(av).localeCompare(String(bv));
          return ascending ? cmp : -cmp;
        });
      }

      return { data: result, error: null };
    };

    const builder = {
      select() {
        operation = 'select';
        return builder;
      },
      insert(rowsToInsert) {
        operation = 'insert';
        payload = rowsToInsert;
        return builder;
      },
      delete() {
        operation = 'delete';
        return builder;
      },
      eq(column, value) {
        filters.push({ column, value });
        return builder;
      },
      order(column, options = {}) {
        orderBy = {
          column,
          ascending: options.ascending !== false,
        };
        return builder;
      },
      then(onFulfilled, onRejected) {
        return execute().then(onFulfilled, onRejected);
      },
    };

    return builder;
  };

  return { auth, from };
}

const hasSupabaseConfig =
  isValidHttpUrl(supabaseUrl) &&
  typeof supabaseKey === 'string' &&
  supabaseKey.trim().length > 0;

if (!hasSupabaseConfig) {
  console.warn(
    'Supabase credentials are not configured. Running with localStorage demo fallback.'
  );
}

export const supabase = hasSupabaseConfig
  ? createClient(supabaseUrl.trim(), supabaseKey.trim())
  : createLocalFallbackClient();
