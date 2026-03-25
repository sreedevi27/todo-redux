import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk to fetch initial todos from placeholder API
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
  if (!res.ok) throw new Error('Failed to fetch todos');
  const data = await res.json();
  // Normalize items to only include fields the app needs
  return data.map((t) => ({ id: t.id, title: t.title, completed: !!t.completed }));
});

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  filter: 'all', // 'all' | 'active' | 'completed'
  editingId: null,
  editingText: '',
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo(state, action) {
      // action.payload should be an object { id, title, completed? }
      const { id = Date.now(), title, completed = false } = action.payload;
      state.items.push({ id, title, completed });
    },
    toggleTodo(state, action) {
      const id = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) todo.completed = !todo.completed;
    },
    deleteTodo(state, action) {
      const id = action.payload;
      state.items = state.items.filter((t) => t.id !== id);
    },
    setFilter(state, action) {
      state.filter = action.payload; // expect 'all'|'active'|'completed'
    },
    startEdit(state, action) {
      const id = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) {
        state.editingId = id;
        state.editingText = todo.title;
      }
    },
    cancelEdit(state) {
      state.editingId = null;
      state.editingText = '';
    },
    updateTodo(state, action) {
      const { id, title } = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) {
        todo.title = title;
      }
      // clear editing state after update
      state.editingId = null;
      state.editingText = '';
    },
    setEditingText(state, action) {
      state.editingText = action.payload;
    },
    clearCompleted(state) {
      state.items = state.items.filter((t) => !t.completed);
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const {
  addTodo,
  toggleTodo,
  deleteTodo,
  setFilter,
  startEdit,
  cancelEdit,
  updateTodo,
  setEditingText,
  clearCompleted,
} = todosSlice.actions;

export default todosSlice.reducer;

// Selectors
export const selectAllTodos = (state) => state.todos.items;
export const selectTodoById = (state, id) => state.todos.items.find((t) => t.id === id);
export const selectFilter = (state) => state.todos.filter;

export const selectFilteredTodos = (state) => {
  const { items, filter } = state.todos;
  switch (filter) {
    case 'active':
      return items.filter((t) => !t.completed);
    case 'completed':
      return items.filter((t) => t.completed);
    case 'all':
    default:
      return items;
  }
};

export const selectCounts = (state) => {
  const total = state.todos.items.length;
  const completed = state.todos.items.filter((t) => t.completed).length;
  return { total, completed, active: total - completed };
};
