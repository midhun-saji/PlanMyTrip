import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/api';

export const fetchCustomers = createAsyncThunk(
  'users/fetchCustomers',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/users', { params: { role: 'customer' } });
      return data;
    } catch {
      return rejectWithValue('Unable to load customers');
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    customers: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.loading = false;
        state.customers = action.payload;
      })
      .addCase(fetchCustomers.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default usersSlice.reducer;
