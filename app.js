(() => {
  const STORAGE_KEY = 'ledger_budget_app_v1';
  const DEFAULT_BUDGET = 2500;

  const CATEGORIES = {
    housing: { label: 'Housing', color: '#0f766e', soft: '#ccfbf1' },
    food: { label: 'Food & Dining', color: '#2563eb', soft: '#dbeafe' },
    transport: { label: 'Transport', color: '#7c3aed', soft: '#ede9fe' },
    utilities: { label: 'Utilities', color: '#d97706', soft: '#fef3c7' },
    entertainment: { label: 'Entertainment', color: '#db2777', soft: '#fce7f3' },
    savings: { label: 'Savings', color: '#059669', soft: '#d1fae5' },
    other: { label: 'Other', color: '#4b5563', soft: '#f3f4f6' },
    income: { label: 'Income', color: '#059669', soft: '#d1fae5' }
  };

  const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  });

  // State
  let store = loadStore();
  let activeMonth = getMonthKey(new Date());
  let txType = 'expense';

  // DOM References
  const monthLabelEl = document.getElementById('current-month-label');
  const prevMonthBtn = document.getElementById('prev-month');
  const nextMonthBtn = document.getElementById('next-month');

  const seedBtn = document.getElementById('seed-btn');
  const exportBtn = document.getElementById('export-btn');
  const clearBtn = document.getElementById('clear-btn');

  const totalBudgetEl = document.getElementById('total-budget');
  const extraIncomeNoteEl = document.getElementById('extra-income-note');
  const editBudgetBtn = document.getElementById('edit-budget-btn');
  const budgetDisplayWrap = document.getElementById('budget-display-wrap');
  const budgetEditForm = document.getElementById('budget-edit-form');
  const budgetInput = document.getElementById('budget-input');
  const cancelBudgetBtn = document.getElementById('cancel-budget-btn');

  const totalSpentEl = document.getElementById('total-spent');
  const spentPercentBadgeEl = document.getElementById('spent-percent-badge');
  const overallProgressBarEl = document.getElementById('overall-progress-bar');
  const spentSubEl = document.getElementById('spent-sub');

  const remainingBalanceEl = document.getElementById('remaining-balance');
  const statusBadgeEl = document.getElementById('status-badge');
  const remainingSubEl = document.getElementById('remaining-sub');

  const txForm = document.getElementById('transaction-form');
  const typeButtons = document.querySelectorAll('.type-btn');
  const txTitleInput = document.getElementById('tx-title');
  const txAmountInput = document.getElementById('tx-amount');
  const txDateInput = document.getElementById('tx-date');
  const txCategorySelect = document.getElementById('tx-category');
  const categoryFieldEl = document.getElementById('category-field');
  const formErrorEl = document.getElementById('form-error');

  const stackedBarEl = document.getElementById('stacked-bar');
  const categoryListEl = document.getElementById('category-list');
  const categoryTotalLabelEl = document.getElementById('category-total-label');

  const searchInput = document.getElementById('search-input');
  const filterTypeSelect = document.getElementById('filter-type');
  const filterCategorySelect = document.getElementById('filter-category');
  const txCountLabelEl = document.getElementById('tx-count-label');
  const txListEl = document.getElementById('transaction-list');
  const emptyStateEl = document.getElementById('empty-state');

  // Helpers
  function getMonthKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }

  function shiftMonth(monthKey, delta) {
    const [year, month] = monthKey.split('-').map(Number);
    const d = new Date(year, month - 1 + delta, 1);
    return getMonthKey(d);
  }

  function formatMonthLabel(monthKey) {
    const [year, month] = monthKey.split('-').map(Number);
    const d = new Date(year, month - 1, 1);
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }

  function getDefaultDateForMonth(monthKey) {
    const todayKey = getMonthKey(new Date());
    if (monthKey === todayKey) {
      return new Date().toISOString().slice(0, 10);
    }
    return `${monthKey}-01`;
  }

  function formatMoney(amount) {
    return currencyFormatter.format(amount);
  }

  function formatShortDate(isoDate) {
    const [y, m, d] = isoDate.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { months: {} };
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && parsed.months ? parsed : { months: {} };
    } catch {
      return { months: {} };
    }
  }

  function saveStore() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }

  function getMonthData(monthKey) {
    if (!store.months[monthKey]) {
      store.months[monthKey] = {
        budget: DEFAULT_BUDGET,
        transactions: []
      };
    }
    return store.months[monthKey];
  }

  function generateId() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return `tx_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function showFormError(message) {
    formErrorEl.textContent = message;
    formErrorEl.classList.remove('hidden');
  }

  function clearFormError() {
    formErrorEl.textContent = '';
    formErrorEl.classList.add('hidden');
  }

  // Rendering
  function render() {
    const data = getMonthData(activeMonth);
    monthLabelEl.textContent = formatMonthLabel(activeMonth);

    renderSummary(data);
    renderCategories(data.transactions);
    renderTransactions(data.transactions);
  }

  function renderSummary(data) {
    const baseBudget = Number(data.budget) || 0;
    const expenses = data.transactions.filter(t => t.type === 'expense');
    const incomes = data.transactions.filter(t => t.type === 'income');

    const totalSpent = expenses.reduce((sum, t) => sum + t.amount, 0);
    const extraIncome = incomes.reduce((sum, t) => sum + t.amount, 0);
    const effectiveBudget = baseBudget + extraIncome;
    const remaining = effectiveBudget - totalSpent;

    totalBudgetEl.textContent = formatMoney(effectiveBudget);
    extraIncomeNoteEl.textContent = extraIncome > 0
      ? `${formatMoney(baseBudget)} base + ${formatMoney(extraIncome)} income`
      : 'Base target for the month';

    totalSpentEl.textContent = formatMoney(totalSpent);
    spentSubEl.textContent = `${expenses.length} ${expenses.length === 1 ? 'expense' : 'expenses'} recorded`;

    const rawPct = effectiveBudget > 0 ? (totalSpent / effectiveBudget) * 100 : (totalSpent > 0 ? 100 : 0);
    const displayPct = Math.round(rawPct);
    const barPct = Math.min(100, Math.max(0, rawPct));

    spentPercentBadgeEl.textContent = `${displayPct}%`;
    overallProgressBarEl.style.width = `${barPct}%`;

    overallProgressBarEl.classList.remove('warn', 'danger');
    spentPercentBadgeEl.classList.remove('badge-neutral', 'badge-good', 'badge-warn', 'badge-danger');

    if (rawPct >= 100 && totalSpent > 0) {
      overallProgressBarEl.classList.add('danger');
      spentPercentBadgeEl.classList.add('badge-danger');
    } else if (rawPct >= 80) {
      overallProgressBarEl.classList.add('warn');
      spentPercentBadgeEl.classList.add('badge-warn');
    } else if (totalSpent > 0) {
      spentPercentBadgeEl.classList.add('badge-good');
    } else {
      spentPercentBadgeEl.classList.add('badge-neutral');
    }

    remainingBalanceEl.textContent = formatMoney(remaining);
    remainingBalanceEl.classList.remove('is-negative', 'is-positive');
    statusBadgeEl.classList.remove('badge-good', 'badge-warn', 'badge-danger');

    if (remaining < 0) {
      remainingBalanceEl.classList.add('is-negative');
      statusBadgeEl.classList.add('badge-danger');
      statusBadgeEl.textContent = 'Over Budget';
      remainingSubEl.textContent = `${formatMoney(Math.abs(remaining))} over limit`;
    } else if (effectiveBudget > 0 && rawPct >= 80) {
      statusBadgeEl.classList.add('badge-warn');
      statusBadgeEl.textContent = 'Near Limit';
      remainingSubEl.textContent = 'Approaching monthly limit';
    } else {
      remainingBalanceEl.classList.add('is-positive');
      statusBadgeEl.classList.add('badge-good');
      statusBadgeEl.textContent = 'On Track';
      remainingSubEl.textContent = 'Available to spend';
    }
  }

  function renderCategories(transactions) {
    const expenses = transactions.filter(t => t.type === 'expense');
    const totalSpent = expenses.reduce((sum, t) => sum + t.amount, 0);
    categoryTotalLabelEl.textContent = formatMoney(totalSpent);

    categoryListEl.innerHTML = '';
    stackedBarEl.innerHTML = '';

    if (expenses.length === 0 || totalSpent === 0) {
      stackedBarEl.classList.add('hidden');
      const note = document.createElement('p');
      note.className = 'empty-note';
      note.textContent = 'Add an expense to see category breakdown.';
      categoryListEl.appendChild(note);
      return;
    }

    const totals = {};
    for (const tx of expenses) {
      const cat = CATEGORIES[tx.category] ? tx.category : 'other';
      totals[cat] = (totals[cat] || 0) + tx.amount;
    }

    const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);

    stackedBarEl.classList.remove('hidden');
    for (const [catKey, amount] of sorted) {
      const pct = (amount / totalSpent) * 100;
      const seg = document.createElement('div');
      seg.className = 'stacked-segment';
      seg.style.width = `${pct}%`;
      seg.style.backgroundColor = CATEGORIES[catKey].color;
      seg.title = `${CATEGORIES[catKey].label}: ${formatMoney(amount)} (${Math.round(pct)}%)`;
      stackedBarEl.appendChild(seg);
    }

    for (const [catKey, amount] of sorted) {
      const cat = CATEGORIES[catKey];
      const pct = Math.round((amount / totalSpent) * 100);

      const item = document.createElement('div');
      item.className = 'category-item';

      const top = document.createElement('div');
      top.className = 'category-item-top';

      const nameWrap = document.createElement('span');
      nameWrap.className = 'category-name-wrap';

      const dot = document.createElement('span');
      dot.className = 'cat-dot';
      dot.style.backgroundColor = cat.color;

      const labelText = document.createElement('span');
      labelText.textContent = cat.label;

      nameWrap.append(dot, labelText);

      const amountWrap = document.createElement('span');
      amountWrap.className = 'category-amount';
      amountWrap.textContent = formatMoney(amount);

      const pctSpan = document.createElement('span');
      pctSpan.className = 'category-pct';
      pctSpan.textContent = `${pct}%`;
      amountWrap.appendChild(pctSpan);

      top.append(nameWrap, amountWrap);

      const track = document.createElement('div');
      track.className = 'category-bar-track';

      const fill = document.createElement('div');
      fill.className = 'category-bar-fill';
      fill.style.width = `${(amount / totalSpent) * 100}%`;
      fill.style.backgroundColor = cat.color;

      track.appendChild(fill);
      item.append(top, track);
      categoryListEl.appendChild(item);
    }
  }

  function renderTransactions(transactions) {
    const query = searchInput.value.trim().toLowerCase();
    const typeFilter = filterTypeSelect.value;
    const categoryFilter = filterCategorySelect.value;

    const filtered = transactions
      .filter(tx => {
        if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
        if (categoryFilter !== 'all' && tx.category !== categoryFilter) return false;
        if (query && !tx.title.toLowerCase().includes(query)) return false;
        return true;
      })
      .sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return (b.createdAt || 0) - (a.createdAt || 0);
      });

    txCountLabelEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;
    txListEl.innerHTML = '';

    if (filtered.length === 0) {
      emptyStateEl.classList.remove('hidden');
      const titleEl = emptyStateEl.querySelector('.empty-title');
      const subEl = emptyStateEl.querySelector('.empty-subtitle');
      if (transactions.length > 0) {
        titleEl.textContent = 'No matching transactions';
        subEl.textContent = 'Try adjusting your search or filter criteria.';
      } else {
        titleEl.textContent = 'No transactions yet';
        subEl.textContent = 'Add an expense or income on the left, or load sample data to explore.';
      }
      return;
    }

    emptyStateEl.classList.add('hidden');

    for (const tx of filtered) {
      const cat = CATEGORIES[tx.category] || CATEGORIES.other;

      const li = document.createElement('li');
      li.className = 'tx-item';

      const left = document.createElement('div');
      left.className = 'tx-left';

      const indicator = document.createElement('div');
      indicator.className = 'tx-indicator';
      indicator.style.backgroundColor = cat.soft;
      indicator.style.color = cat.color;
      indicator.textContent = cat.label.charAt(0);

      const details = document.createElement('div');
      details.className = 'tx-details';

      const title = document.createElement('p');
      title.className = 'tx-title';
      title.textContent = tx.title;

      const meta = document.createElement('p');
      meta.className = 'tx-meta';
      meta.textContent = `${cat.label} · ${formatShortDate(tx.date)}`;

      details.append(title, meta);
      left.append(indicator, details);

      const right = document.createElement('div');
      right.className = 'tx-right';

      const amount = document.createElement('span');
      amount.className = `tx-amount ${tx.type}`;
      amount.textContent = `${tx.type === 'income' ? '+' : '-'}${formatMoney(tx.amount)}`;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'tx-delete';
      delBtn.title = 'Delete transaction';
      delBtn.setAttribute('aria-label', `Delete ${tx.title}`);
      delBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>`;
      delBtn.addEventListener('click', () => deleteTransaction(tx.id));

      right.append(amount, delBtn);
      li.append(left, right);
      txListEl.appendChild(li);
    }
  }

  // Actions
  function deleteTransaction(id) {
    const data = getMonthData(activeMonth);
    data.transactions = data.transactions.filter(t => t.id !== id);
    saveStore();
    render();
  }

  function setTransactionType(type) {
    txType = type;
    typeButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.type === type);
    });
    categoryFieldEl.classList.toggle('hidden', type === 'income');
    clearFormError();
  }

  function switchMonth(delta) {
    activeMonth = shiftMonth(activeMonth, delta);
    txDateInput.value = getDefaultDateForMonth(activeMonth);
    closeBudgetEditor();
    render();
  }

  function openBudgetEditor() {
    const data = getMonthData(activeMonth);
    budgetInput.value = data.budget;
    budgetDisplayWrap.classList.add('hidden');
    editBudgetBtn.classList.add('hidden');
    budgetEditForm.classList.remove('hidden');
    budgetInput.focus();
    budgetInput.select();
  }

  function closeBudgetEditor() {
    budgetEditForm.classList.add('hidden');
    budgetDisplayWrap.classList.remove('hidden');
    editBudgetBtn.classList.remove('hidden');
  }

  function loadSampleData() {
    const data = getMonthData(activeMonth);
    if (data.transactions.length > 0 && !confirm('Replace this month’s data with sample transactions?')) {
      return;
    }

    const baseDate = activeMonth;
    data.budget = 2600;
    data.transactions = [
      { id: generateId(), type: 'expense', title: 'Apartment Rent', amount: 1150, category: 'housing', date: `${baseDate}-01`, createdAt: 1 },
      { id: generateId(), type: 'expense', title: 'Trader Joe’s Groceries', amount: 142.5, category: 'food', date: `${baseDate}-03`, createdAt: 2 },
      { id: generateId(), type: 'expense', title: 'Electric & Internet', amount: 118.0, category: 'utilities', date: `${baseDate}-05`, createdAt: 3 },
      { id: generateId(), type: 'expense', title: 'Metro Pass', amount: 75.0, category: 'transport', date: `${baseDate}-06`, createdAt: 4 },
      { id: generateId(), type: 'income', title: 'Design Consulting', amount: 450.0, category: 'income', date: `${baseDate}-08`, createdAt: 5 },
      { id: generateId(), type: 'expense', title: 'Emergency Fund Transfer', amount: 300.0, category: 'savings', date: `${baseDate}-10`, createdAt: 6 },
      { id: generateId(), type: 'expense', title: 'Cinema & Dinner', amount: 64.25, category: 'entertainment', date: `${baseDate}-12`, createdAt: 7 },
      { id: generateId(), type: 'expense', title: 'Coffee & Lunch', amount: 28.8, category: 'food', date: `${baseDate}-14`, createdAt: 8 }
    ];
    saveStore();
    render();
  }

  function exportCsv() {
    const data = getMonthData(activeMonth);
    if (data.transactions.length === 0) {
      alert('No transactions to export for this month.');
      return;
    }

    const escapeCsv = val => `"${String(val).replace(/"/g, '""')}"`;
    const rows = [
      ['Date', 'Description', 'Type', 'Category', 'Amount'].join(',')
    ];

    const sorted = [...data.transactions].sort((a, b) => a.date.localeCompare(b.date));
    for (const tx of sorted) {
      const catLabel = (CATEGORIES[tx.category] || CATEGORIES.other).label;
      rows.push([
        escapeCsv(tx.date),
        escapeCsv(tx.title),
        escapeCsv(tx.type),
        escapeCsv(catLabel),
        tx.type === 'expense' ? -tx.amount : tx.amount
      ].join(','));
    }

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ledger-${activeMonth}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function clearMonth() {
    const data = getMonthData(activeMonth);
    if (data.transactions.length === 0 && data.budget === DEFAULT_BUDGET) return;
    if (!confirm(`Reset all transactions and budget for ${formatMonthLabel(activeMonth)}?`)) return;

    store.months[activeMonth] = {
      budget: DEFAULT_BUDGET,
      transactions: []
    };
    saveStore();
    render();
  }

  // Event Listeners
  prevMonthBtn.addEventListener('click', () => switchMonth(-1));
  nextMonthBtn.addEventListener('click', () => switchMonth(1));

  editBudgetBtn.addEventListener('click', openBudgetEditor);
  cancelBudgetBtn.addEventListener('click', closeBudgetEditor);

  budgetEditForm.addEventListener('submit', e => {
    e.preventDefault();
    const val = parseFloat(budgetInput.value);
    if (Number.isNaN(val) || val < 0) {
      budgetInput.focus();
      return;
    }
    const data = getMonthData(activeMonth);
    data.budget = Math.round(val * 100) / 100;
    saveStore();
    closeBudgetEditor();
    render();
  });

  typeButtons.forEach(btn => {
    btn.addEventListener('click', () => setTransactionType(btn.dataset.type));
  });

  txForm.addEventListener('submit', e => {
    e.preventDefault();
    clearFormError();

    const title = txTitleInput.value.trim();
    const amount = parseFloat(txAmountInput.value);
    const date = txDateInput.value;
    const category = txType === 'income' ? 'income' : txCategorySelect.value;

    if (!title) {
      showFormError('Please enter a description.');
      txTitleInput.focus();
      return;
    }
    if (Number.isNaN(amount) || amount <= 0) {
      showFormError('Please enter an amount greater than 0.');
      txAmountInput.focus();
      return;
    }
    if (!date) {
      showFormError('Please choose a valid date.');
      txDateInput.focus();
      return;
    }

    const txMonth = date.slice(0, 7);
    const targetData = getMonthData(txMonth);
    targetData.transactions.push({
      id: generateId(),
      type: txType,
      title,
      amount: Math.round(amount * 100) / 100,
      category,
      date,
      createdAt: Date.now()
    });

    // Switch view to transaction's month if user picked a different month
    if (txMonth !== activeMonth) {
      activeMonth = txMonth;
    }

    saveStore();
    txTitleInput.value = '';
    txAmountInput.value = '';
    txTitleInput.focus();
    render();
  });

  searchInput.addEventListener('input', () => renderTransactions(getMonthData(activeMonth).transactions));
  filterTypeSelect.addEventListener('change', () => renderTransactions(getMonthData(activeMonth).transactions));
  filterCategorySelect.addEventListener('change', () => renderTransactions(getMonthData(activeMonth).transactions));

  seedBtn.addEventListener('click', loadSampleData);
  exportBtn.addEventListener('click', exportCsv);
  clearBtn.addEventListener('click', clearMonth);

  // Init
  txDateInput.value = getDefaultDateForMonth(activeMonth);
  render();
})();
