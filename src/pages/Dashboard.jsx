
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { logoutUser } from '../lib/auth';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '',
    type: 'expense',
    amount: '',
    category: '',
    description: '',
    transaction_date: new Date().toISOString().split('T')[0]
  });

  const fetchTransactions = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', user.id)
      .order('transaction_date', { ascending: false });

    if (error) {
      console.error(error.message);
      alert('Unable to load transactions.');
    } else {
      setTransactions(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchTransactions();
  }, [user]);

  const income = transactions
    .filter(item => item.type === 'income')
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expenses = transactions
    .filter(item => item.type === 'expense')
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();

    if (!user || !form.title.trim() || !form.category.trim() ||
        !form.amount || Number(form.amount) <= 0) {
      alert('Please enter valid transaction details.');
      return;
    }

    setSaving(true);

    const { error } = await supabase.from('transactions').insert([{
      user_id: user.id,
      title: form.title.trim(),
      type: form.type,
      amount: Number(form.amount),
      category: form.category.trim(),
      description: form.description.trim(),
      transaction_date: form.transaction_date
    }]);

    setSaving(false);

    if (error) {
      alert(error.message);
      return;
    }

    setForm({
      title: '',
      type: 'expense',
      amount: '',
      category: '',
      description: '',
      transaction_date: new Date().toISOString().split('T')[0]
    });

    await fetchTransactions();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;

    const { error } = await supabase
      .from('transactions')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) {
      alert(error.message);
      return;
    }

    await fetchTransactions();
  };

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Budget Planning Dashboard</h1>
          <p>Welcome, {user?.user_metadata?.full_name || user?.email}</p>
        </div>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <section className="summary-cards">
        <div className="summary-card">
          <h3>Total Income</h3>
          <h2>₹{income.toFixed(2)}</h2>
        </div>

        <div className="summary-card">
          <h3>Total Expenses</h3>
          <h2>₹{expenses.toFixed(2)}</h2>
        </div>

        <div className="summary-card">
          <h3>Available Balance</h3>
          <h2>₹{(income - expenses).toFixed(2)}</h2>
        </div>
      </section>

      <section className="transactions-section">
        <h2>Add Transaction</h2>

        <form onSubmit={handleAddTransaction}>
          <input
            name="title"
            placeholder="Transaction title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <select name="type" value={form.type} onChange={handleChange}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <input
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Amount (₹)"
            value={form.amount}
            onChange={handleChange}
            required
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            required
          />

          <input
            name="description"
            placeholder="Description (optional)"
            value={form.description}
            onChange={handleChange}
          />

          <input
            name="transaction_date"
            type="date"
            value={form.transaction_date}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Add Transaction'}
          </button>
        </form>
      </section>

      <section className="transactions-section">
        <h2>Recent Transactions</h2>

        {loading ? (
          <p>Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p>No transactions found. Add your first transaction above.</p>
        ) : (
          <div className="transaction-list">
            {transactions.map(item => (
              <div className="transaction-item" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.category} · {item.transaction_date}</p>
                </div>

                <strong className={item.type}>
                  {item.type === 'income' ? '+' : '-'}₹
                  {Number(item.amount).toFixed(2)}
                </strong>

                <button onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
