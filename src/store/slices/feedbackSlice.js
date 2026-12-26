import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/api';
import { customerFeedbackList } from '../../data/dashboardData';

export const fetchFeedback = createAsyncThunk(
  'feedback/fetchFeedback',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/feedback');
      return data;
    } catch {
      return rejectWithValue('Using fallback feedback');
    }
  }
);

export const submitFeedback = createAsyncThunk(
  'feedback/submitFeedback',
  async (payload, { rejectWithValue }) => {
    try {
      const record = {
        id: `FB-${Date.now().toString().slice(-4)}`,
        date: '20 Dec 2026',
        agencyReply: '',
        status: 'Published',
        ...payload,
      };
      const { data } = await api.post('/feedback', record);
      return data;
    } catch {
      return rejectWithValue('Could not submit feedback.');
    }
  }
);

export const updateFeedback = createAsyncThunk(
  'feedback/updateFeedback',
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const { data } = await api.patch(`/feedback/${id}`, updates);
      return data;
    } catch {
      return rejectWithValue('Could not update feedback');
    }
  }
);

export const deleteFeedback = createAsyncThunk(
  'feedback/deleteFeedback',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/feedback/${id}`);
      return id;
    } catch {
      return rejectWithValue('Could not delete feedback');
    }
  }
);

export const submitInquiry = createAsyncThunk(
  'feedback/submitInquiry',
  async (inquiry, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/inquiries', {
        id: `INQ-${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...inquiry,
      });
      return data;
    } catch {
      return rejectWithValue('Could not send inquiry.');
    }
  }
);

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState: {
    items: customerFeedbackList,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeedback.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(submitFeedback.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateFeedback.fulfilled, (state, action) => {
        const idx = state.items.findIndex((f) => f.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteFeedback.fulfilled, (state, action) => {
        state.items = state.items.filter((f) => f.id !== action.payload);
      });
  },
});

export default feedbackSlice.reducer;
