import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/api';

const STORAGE_KEY = 'travelease_user';

const loadStoredUser = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const saveStoredUser = (user) => {
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
};

const isAgencyAuthorized = (agency) =>
  Boolean(agency && (agency.status === 'Active' || agency.status === 'Approved'));

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data: users } = await api.get('/users');
      const found = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (!found || found.password !== password) {
        return rejectWithValue('Invalid email address or password.');
      }

      const safeUser = { ...found };
      delete safeUser.password;

      if (safeUser.role === 'agency') {
        if (!safeUser.agencyId) {
          return rejectWithValue(
            'Agency account is not registered by Admin. Access denied.'
          );
        }
        try {
          const { data: agency } = await api.get(`/agencies/${safeUser.agencyId}`);
          if (!isAgencyAuthorized(agency)) {
            return rejectWithValue(
              'This agency’s access has been suspended by Admin.'
            );
          }
          safeUser.location = agency.location;
          safeUser.licenseId = agency.licenseNo;
          safeUser.status = agency.status;
        } catch {
          return rejectWithValue(
            'This agency is not in the Admin Registered Agencies list. Access denied.'
          );
        }
      }

      saveStoredUser(safeUser);
      return safeUser;
    } catch {
      return rejectWithValue(
        'Cannot connect to JSON Server (port 3001). Start it with "npm run dev" or "npm run server".'
      );
    }
  }
);

export const registerCustomer = createAsyncThunk(
  'auth/registerCustomer',
  async ({ name, email, phone, city, password }, { rejectWithValue }) => {
    try {
      const { data: users } = await api.get('/users');
      const exists = users.some(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (exists) {
        return rejectWithValue('An account with this email already exists.');
      }

      const initials = name
        .trim()
        .split(/\s+/)
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

      const newCustomer = {
        id: `CUST-${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role: 'customer',
        phone: phone.trim(),
        city: city.trim() || 'Kochi, Kerala',
        memberSince: 'December 2026',
        tier: 'Emerald Voyager',
        initials: initials || 'TE',
        bookings: 0,
        totalSpend: '₹0',
        joined: 'Dec 2026',
        status: 'Active',
      };

      const { data: created } = await api.post('/users', newCustomer);
      const safeUser = { ...created };
      delete safeUser.password;
      return safeUser;
    } catch {
      return rejectWithValue(
        'Unable to register right now. Ensure JSON Server is running on port 3001.'
      );
    }
  }
);

export const syncCurrentUser = createAsyncThunk(
  'auth/syncCurrentUser',
  async (_, { getState }) => {
    const current = getState().auth.user;
    if (!current) return null;
    try {
      const { data: fresh } = await api.get(`/users/${current.id}`);
      const safeUser = { ...fresh };
      delete safeUser.password;

      if (safeUser.role === 'agency') {
        if (!safeUser.agencyId) {
          saveStoredUser(null);
          return { revoked: true };
        }
        try {
          const { data: agency } = await api.get(`/agencies/${safeUser.agencyId}`);
          if (!isAgencyAuthorized(agency)) {
            saveStoredUser(null);
            return { revoked: true };
          }
          safeUser.location = agency.location;
          safeUser.licenseId = agency.licenseNo;
          safeUser.status = agency.status;
        } catch {
          saveStoredUser(null);
          return { revoked: true };
        }
      }

      saveStoredUser(safeUser);
      return { user: safeUser };
    } catch (err) {
      if (err?.response?.status === 404) {
        saveStoredUser(null);
        return { revoked: true };
      }
      return { user: current };
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: loadStoredUser(),
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.error = null;
      saveStoredUser(null);
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Login failed';
      })
      .addCase(registerCustomer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerCustomer.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerCustomer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Registration failed';
      })
      .addCase(syncCurrentUser.fulfilled, (state, action) => {
        if (action.payload?.revoked) {
          state.user = null;
        } else if (action.payload?.user) {
          state.user = action.payload.user;
        }
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
