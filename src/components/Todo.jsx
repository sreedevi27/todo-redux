import React, { useState, useEffect } from 'react';

function Todo() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'

  // fetch sample todos
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=4');
        const data = await res.json();
        // normalize
        setTodos(data.map((t) => ({ id: t.id, title: t.title, completed: !!t.completed })));
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  const addTodo = () => {
    if (!input.trim()) return;
    const newTodo = { id: Date.now(), title: input.trim(), completed: false };
    setTodos((s) => [newTodo, ...s]);
    setInput('');
    setFilter('all');
  };

  const toggleTodo = (id) => {
    setTodos((s) => s.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const counts = {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    active: todos.filter((t) => !t.completed).length,
  };

  // styles
  const cardStyle = {
    maxWidth: 480,
    margin: '32px auto',
    padding: 20,
    borderRadius: 10,
    border: '1px solid #eee',
    background: '#fff',
    boxShadow: '0 4px 18px rgba(15, 15, 15, 0.06)',
  };

  const filterBtn = (active) => ({
    padding: '6px 10px',
    borderRadius: 6,
    border: active ? 'none' : '1px solid #e6e6e6',
    background: active ? '#f6c200' : '#fff',
    color: active ? '#111' : '#333',
    cursor: 'pointer',
  });

  if (loading) return <p style={{ textAlign: 'center' }}>Loading...</p>;
  if (error) return <p style={{ textAlign: 'center' }}>Error: {error.message}</p>;

  return (
    <div style={cardStyle}>
      <h3 style={{ textAlign: 'center', margin: '0 0 12px', fontSize: 18, fontWeight: 600 }}>Daily Todos ({counts.completed}/{counts.total})</h3>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add new todo"
          style={{ flex: 1, padding: '10px 12px', borderRadius: 6, border: '1px solid #eee' }}
        />
        <button onClick={addTodo} style={{ padding: '10px 14px', borderRadius: 6, background: '#f6c200', border: 'none', cursor: 'pointer' }}>Add</button>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <button onClick={() => setFilter('all')} style={filterBtn(filter === 'all')}>All ({counts.total})</button>
        <button onClick={() => setFilter('active')} style={filterBtn(filter === 'active')}>Active ({counts.active})</button>
        <button onClick={() => setFilter('completed')} style={filterBtn(filter === 'completed')}>Completed ({counts.completed})</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {filtered.map((todo) => (
          <li key={todo.id} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
              <input type="checkbox" checked={!!todo.completed} onChange={() => toggleTodo(todo.id)} />
              <div style={{ flex: 1, padding: '10px 12px', borderRadius: 6, background: '#fafafa', border: '1px solid #f0f0f0' }}>
                <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#9aa0a6' : '#111' }}>{todo.title}</span>
              </div>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
