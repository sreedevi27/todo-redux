import { configureStore } from '@reduxjs/toolkit';
import todosReducer from '../features/todos/todoSlice';

// Configure the Redux store and wire the todos reducer
const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

export default store;
