import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import catalogReducer from './slices/catalogSlice';
import bookingReducer from './slices/bookingSlice';
import feedbackReducer from './slices/feedbackSlice';
import usersReducer from './slices/usersSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    catalog: catalogReducer,
    bookings: bookingReducer,
    feedback: feedbackReducer,
    users: usersReducer,
  },
});

export default store;
