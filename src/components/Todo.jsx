import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchTodos,
  addTodo,
  toggleTodo,
  deleteTodo,
  setFilter,
  startEdit,
  setEditingText,
  updateTodo,
  cancelEdit,
  selectFilteredTodos,
  selectCounts,
  selectFilter,
} from '../features/todos/todoSlice';

function Todo() {
  const dispatch = useDispatch();

  // Local UI state for the add input
  const [input, setInput] = useState('');

  // Read data from the Redux store
  const todos = useSelector(selectFilteredTodos);
  const counts = useSelector(selectCounts);
  const filter = useSelector(selectFilter);
  const status = useSelector((state) => state.todos.status);
  const error = useSelector((state) => state.todos.error);
  const editingId = useSelector((state) => state.todos.editingId);
  const editingText = useSelector((state) => state.todos.editingText);

  // Fetch initial todos using the thunk
  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleAdd = () => {
    if (!input.trim()) return;
    dispatch(addTodo({ title: input.trim() }));
    setInput('');
  };

  const handleToggle = (id) => {
    dispatch(toggleTodo(id));
  };

  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
  };

  const handleStartEdit = (id) => {
    dispatch(startEdit(id));
  };

  const handleSaveEdit = () => {
    if (!editingId) return;
    dispatch(updateTodo({ id: editingId, title: editingText }));
  };

  const handleCancelEdit = () => {
    dispatch(cancelEdit());
  };

  const select = (f) => dispatch(setFilter(f));

  return (
    <div>
      {status === 'loading' && <p>Loading...</p>}
      {status === 'failed' && <p>Error: {error}</p>}

      <div className="todo-card" style={{ maxWidth: 460, margin: '24px auto', padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
        <h3 style={{ textAlign: 'center', margin: '0 0 12px' }}>Daily Todos ({counts.completed}/{counts.total})</h3>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input
            type="text"
            placeholder="Add new todo"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{ flex: 1, padding: 8, borderRadius: 4, border: '1px solid #ddd' }}
          />
          <button onClick={handleAdd} style={{ padding: '8px 12px', background: '#f6c200', border: 'none', borderRadius: 4 }}>Add</button>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <button onClick={() => select('all')} style={{ padding: '6px 10px', borderRadius: 4, border: '1px solid #ddd' }}>All ({counts.total})</button>
          <button onClick={() => select('active')} style={{ padding: '6px 10px', borderRadius: 4, border: '1px solid #ddd' }}>Active ({counts.active})</button>
          <button onClick={() => select('completed')} style={{ padding: '6px 10px', borderRadius: 4, border: 'none', background: '#f6c200' }}>Completed ({counts.completed})</button>
        </div>

        {/* Edit row (shows when editingId is set in store) */}
        {editingId && (
          <div style={{ marginBottom: 12, display: 'flex', gap: 8 }}>
            <input value={editingText} onChange={(e) => dispatch(setEditingText(e.target.value))} style={{ flex: 1, padding: 8 }} />
            <button onClick={handleSaveEdit} style={{ padding: '8px 12px' }}>Save</button>
            <button onClick={handleCancelEdit} style={{ padding: '8px 12px' }}>Cancel</button>
          </div>
        )}

        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {todos.map((todo) => (
            <li key={todo.id} style={{ display: 'flex', alignItems: 'center', padding: '8px 6px', borderRadius: 4, background: '#fafafa', marginBottom: 6 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%' }}>
                <input type="checkbox" checked={!!todo.completed} onChange={() => handleToggle(todo.id)} />
                <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#999' : '#111' }}>{todo.title}</span>
              </label>
              <div style={{ display: 'flex', gap: 8, marginLeft: 8 }}>
                <button
                  onClick={() => handleStartEdit(todo.id)}
                  style={{ padding: '4px 8px', backgroundColor: '#2ecc71', color: '#fff', border: 'none', borderRadius: 4 }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  style={{ padding: '4px 8px', backgroundColor: '#e74c3c', color: '#fff', border: 'none', borderRadius: 4 }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
