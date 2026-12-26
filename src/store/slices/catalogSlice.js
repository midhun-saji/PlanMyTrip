import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/api';
import {
  agencies as fallbackAgencies,
  destinations as fallbackDestinations,
  experiences as fallbackExperiences,
  packages as fallbackPackages,
  testimonials as fallbackTestimonials,
} from '../../data/keralaData';

export const fetchCatalog = createAsyncThunk(
  'catalog/fetchCatalog',
  async (_, { rejectWithValue }) => {
    try {
      const [destRes, expRes, agRes, pkgRes, testRes] = await Promise.all([
        api.get('/destinations'),
        api.get('/experiences'),
        api.get('/agencies'),
        api.get('/packages'),
        api.get('/testimonials'),
      ]);
      return {
        destinations: destRes.data,
        experiences: expRes.data,
        agencies: agRes.data,
        packages: pkgRes.data,
        testimonials: testRes.data,
      };
    } catch {
      return rejectWithValue('Using offline fallback catalog');
    }
  }
);

export const addPackage = createAsyncThunk(
  'catalog/addPackage',
  async (pkgData, { rejectWithValue }) => {
    try {
      const newPkg = {
        id: `pkg-${Date.now()}`,
        rating: 4.8,
        reviewCount: 1,
        mealsIncluded: 'Daily Breakfast',
        groupSize: 'Private (2–6 Guests)',
        image: pkgData.image || '/images/munnar.jpg',
        gallery: pkgData.gallery?.length
          ? pkgData.gallery
          : [pkgData.image || '/images/munnar.jpg'],
        highlights: pkgData.included?.slice(0, 4) || ['Curated Kerala itinerary'],
        itinerary: [
          {
            day: 1,
            title: `Arrival in ${pkgData.destination}`,
            description: `Private transfer and check-in to ${pkgData.hotelCategory}.`,
            stay: pkgData.hotelCategory,
            meals: 'Welcome Dinner',
          },
          {
            day: 2,
            title: `Exploring ${pkgData.destination}`,
            description: pkgData.summary,
            stay: pkgData.hotelCategory,
            meals: 'Breakfast',
          },
        ],
        reviews: [],
        status: 'Published',
        ...pkgData,
      };
      const { data } = await api.post('/packages', newPkg);
      return data;
    } catch {
      return rejectWithValue('Could not create package.');
    }
  }
);

export const updatePackage = createAsyncThunk(
  'catalog/updatePackage',
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const { data } = await api.patch(`/packages/${id}`, updates);
      return data;
    } catch {
      return rejectWithValue('Could not update package.');
    }
  }
);

export const deletePackage = createAsyncThunk(
  'catalog/deletePackage',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/packages/${id}`);
      return id;
    } catch {
      return rejectWithValue('Could not delete package.');
    }
  }
);

export const addAgencyByAdmin = createAsyncThunk(
  'catalog/addAgencyByAdmin',
  async (
    { name, location, contactPerson, contactEmail, phone, licenseNo, specialty, password },
    { rejectWithValue }
  ) => {
    try {
      const emailNormalized = contactEmail.trim().toLowerCase();
      const { data: users } = await api.get('/users');
      const exists = users.some((u) => u.email.toLowerCase() === emailNormalized);
      if (exists) {
        return rejectWithValue('An account with this login email already exists.');
      }

      const agencyId = `AG-${Date.now()}`;
      const newAgency = {
        id: agencyId,
        name: name.trim(),
        location: location.trim(),
        established: '2026',
        rating: 4.8,
        reviewCount: 0,
        packagesOffered: 0,
        specialty: specialty.trim(),
        badge: 'Registered Partner',
        description: specialty.trim(),
        image: '/images/kochi.jpg',
        contactEmail: emailNormalized,
        phone: phone.trim(),
        contactPerson: contactPerson.trim(),
        licenseNo: licenseNo.trim(),
        submittedOn: '20 Dec 2026',
        status: 'Active',
      };

      const { data: createdAgency } = await api.post('/agencies', newAgency);

      await api.post('/users', {
        id: `USR-AG-${Date.now()}`,
        name: name.trim(),
        email: emailNormalized,
        password,
        role: 'agency',
        agencyId,
        location: location.trim(),
        licenseId: licenseNo.trim(),
        status: 'Active',
      });

      return createdAgency;
    } catch {
      return rejectWithValue('Could not add agency. Please verify the server is running.');
    }
  }
);

export const toggleAgencyAccess = createAsyncThunk(
  'catalog/toggleAgencyAccess',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const badge = status === 'Active' ? 'Registered Partner' : 'Access Suspended';
      const { data: updatedAgency } = await api.patch(`/agencies/${id}`, { status, badge });

      const { data: users } = await api.get('/users', { params: { agencyId: id } });
      await Promise.all(
        users.map((u) => api.patch(`/users/${u.id}`, { status }))
      );

      return updatedAgency;
    } catch {
      return rejectWithValue('Could not update agency access.');
    }
  }
);

export const removeAgency = createAsyncThunk(
  'catalog/removeAgency',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/agencies/${id}`);
      const { data: users } = await api.get('/users', { params: { agencyId: id } });
      await Promise.all(users.map((u) => api.delete(`/users/${u.id}`)));
      return id;
    } catch {
      return rejectWithValue('Could not remove agency.');
    }
  }
);

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: {
    destinations: fallbackDestinations,
    experiences: fallbackExperiences,
    agencies: fallbackAgencies.map((a) => ({ ...a, status: 'Active' })),
    packages: fallbackPackages.map((p) => ({ ...p, status: 'Published' })),
    testimonials: fallbackTestimonials,
    apiConnected: false,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCatalog.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCatalog.fulfilled, (state, action) => {
        state.loading = false;
        state.apiConnected = true;
        state.destinations = action.payload.destinations;
        state.experiences = action.payload.experiences;
        state.agencies = action.payload.agencies;
        state.packages = action.payload.packages;
        state.testimonials = action.payload.testimonials;
      })
      .addCase(fetchCatalog.rejected, (state) => {
        state.loading = false;
        state.apiConnected = false;
      })
      .addCase(addPackage.fulfilled, (state, action) => {
        state.packages.unshift(action.payload);
      })
      .addCase(updatePackage.fulfilled, (state, action) => {
        const idx = state.packages.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.packages[idx] = action.payload;
      })
      .addCase(deletePackage.fulfilled, (state, action) => {
        state.packages = state.packages.filter((p) => p.id !== action.payload);
      })
      .addCase(addAgencyByAdmin.fulfilled, (state, action) => {
        state.agencies.unshift(action.payload);
      })
      .addCase(toggleAgencyAccess.fulfilled, (state, action) => {
        const idx = state.agencies.findIndex((a) => a.id === action.payload.id);
        if (idx !== -1) state.agencies[idx] = action.payload;
      })
      .addCase(removeAgency.fulfilled, (state, action) => {
        state.agencies = state.agencies.filter((a) => a.id !== action.payload);
      });
  },
});

export default catalogSlice.reducer;
