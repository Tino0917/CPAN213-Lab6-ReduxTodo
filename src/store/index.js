import {configureStore} from '@reduxjs/toolkit';
import todosReducer from './todosSlice';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
  // Add this explicit configuration:
  devTools: process.env.NODE_ENV !== 'production',
});