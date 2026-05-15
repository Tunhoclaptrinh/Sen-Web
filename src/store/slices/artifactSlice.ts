import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import artifactService from '../../services/artifact.service';
import type { Artifact, ArtifactSearchParams, QueryParams } from '@/types';

interface ArtifactState {
  items: Artifact[];
  currentItem: Artifact | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filters: ArtifactSearchParams;
}

const initialState: ArtifactState = {
  items: [],
  currentItem: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  filters: {},
};

export const fetchArtifacts = createAsyncThunk(
  'artifact/fetchAll',
  async (params: QueryParams | undefined, { rejectWithValue }) => {
    try {
      const response = await artifactService.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchArtifactById = createAsyncThunk(
  'artifact/fetchById',
  async (id: number | string, { rejectWithValue }) => {
    try {
      const response = await artifactService.getById(id);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const searchArtifacts = createAsyncThunk(
  'artifact/search',
  async ({ query, params }: { query: string; params: QueryParams }, { rejectWithValue }) => {
    try {
      const response = await artifactService.search(query, params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Mutating operations (create, update, delete) have been removed for static web app

const artifactSlice = createSlice({
  name: 'artifact',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<ArtifactSearchParams>) => {
      state.filters = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {};
    },
    clearCurrentItem: (state) => {
      state.currentItem = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchArtifacts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchArtifacts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data || [];
        if (action.payload.pagination) {
          state.pagination = {
            page: action.payload.pagination.page || 1,
            limit: action.payload.pagination.limit || 10,
            total: action.payload.pagination.total || 0,
            totalPages: action.payload.pagination.totalPages || 0,
          };
        }
      })
      .addCase(fetchArtifacts.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Lỗi khi tải dữ liệu';
      })
      .addCase(fetchArtifactById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchArtifactById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentItem = action.payload as any;
      })
      .addCase(fetchArtifactById.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Lỗi khi tải chi tiết';
      });
  },
});

export const { setFilters, clearFilters, clearCurrentItem, clearError } = artifactSlice.actions;
export default artifactSlice.reducer;