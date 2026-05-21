import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

export const getFoods = createAsyncThunk(
  'food/getFoods',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get('/foods', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addFood = createAsyncThunk(
  'food/addFood',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.post('/foods', formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateFood = createAsyncThunk(
  'food/updateFood',
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/foods/${id}`, formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteFood = createAsyncThunk(
  'food/deleteFood',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/foods/${id}`);
      return id; // Return ID to remove from state
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const foodSlice = createSlice({
  name: 'food',
  initialState: {
    foods: [],
    totalCount: 0,
    loading: false,
    error: null,
    actionLoading: false,
  },
  reducers: {
    clearFoodError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Get Foods
      .addCase(getFoods.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFoods.fulfilled, (state, action) => {
        state.loading = false;
        state.foods = action.payload.data;
        state.totalCount = action.payload.count;
      })
      .addCase(getFoods.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add Food
      .addCase(addFood.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(addFood.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.foods.unshift(action.payload.data);
        state.totalCount += 1;
      })
      .addCase(addFood.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      })
      // Update Food
      .addCase(updateFood.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(updateFood.fulfilled, (state, action) => {
        state.actionLoading = false;
        const index = state.foods.findIndex((f) => f._id === action.payload.data._id);
        if (index !== -1) {
          state.foods[index] = action.payload.data;
        }
      })
      .addCase(updateFood.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      })
      // Delete Food
      .addCase(deleteFood.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(deleteFood.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.foods = state.foods.filter((f) => f._id !== action.payload);
        state.totalCount -= 1;
      })
      .addCase(deleteFood.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFoodError } = foodSlice.actions;
export default foodSlice.reducer;
