import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { artifactService } from '../../services';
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

// Async thunks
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

export const createArtifact = createAsyncThunk(
  'artifact/create',
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await artifactService.create(data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateArtifact = createAsyncThunk(
  'artifact/update',
  async ({ id, data }: { id: number | string; data: any }, { rejectWithValue }) => {
    try {
      const response = await artifactService.update(id, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteArtifact = createAsyncThunk(
  'artifact/delete',
  async (id: number | string, { rejectWithValue }) => {
    try {
      await artifactService.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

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
      .addCase(fetchArtifacts.fulfilled, (state, _action) => {
        state.loading = false;
        // Mocking for renovation
        state.items = [
          {
            id: 1,
            name: "Sự tích Hồ Gươm",
            image: "/src/assets/images/products/hero_cookies.png",
            type: "STORY",
            currentLocation: "Hoàn Kiếm",
            dynasty: "Hậu Lê",
            description: "Câu chuyện về vua Lê Lợi trả gươm báu cho Rùa Thần sau khi dẹp loạn quân Minh, biểu tượng cho khát vọng hòa bình. Một câu chuyện bất hủ đi cùng năm tháng."
          },
          {
            id: 2,
            name: "Kiến trúc Chùa Một Cột",
            image: "/src/assets/images/products/cookie_one_pillar.png",
            type: "STORY",
            currentLocation: "Ba Đình",
            dynasty: "Nhà Lý",
            description: "Công trình kiến trúc độc đáo tái hiện hình ảnh bông sen nở giữa hồ, mang đậm triết lý nhân sinh và sự thanh cao thoát tục."
          },
          {
            id: 3,
            name: "Văn Miếu Quốc Tử Giám",
            image: "/src/assets/images/products/cookie_gift_boxes.png",
            type: "STORY",
            currentLocation: "Đống Đa",
            dynasty: "Nhà Lý",
            description: "Biểu tượng của truyền thống hiếu học và trọng dụng nhân tài của dân tộc Việt Nam qua hàng thế kỷ. Nơi hội tụ của các bậc hiền tài."
          },
          {
            id: 4,
            name: "Gốm sứ Bát Tràng",
            image: "/src/assets/images/products/hero_cookies.png",
            type: "STORY",
            currentLocation: "Gia Lâm",
            dynasty: "Nhà Trần",
            description: "Làng nghề truyền thống với những sản phẩm tinh xảo, kể lại câu chuyện về bàn tay khéo léo và khối óc sáng tạo của nghệ nhân Việt."
          }
        ] as any;
        state.pagination = {
          page: 1,
          limit: 10,
          total: 4,
          totalPages: 1
        };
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
        // Mock current item if id matches
        const id = Number(action.meta.arg);
        const mocks = [
          {
            id: 1,
            name: "Sự tích Hồ Gươm",
            image: "/src/assets/images/products/hero_cookies.png",
            type: "STORY",
            currentLocation: "Hoàn Kiếm",
            dynasty: "Hậu Lê",
            description: "Câu chuyện về vua Lê Lợi trả gươm báu cho Rùa Thần sau khi dẹp loạn quân Minh, biểu tượng cho khát vọng hòa bình. Một câu chuyện bất hủ đi cùng năm tháng.",
            shortDescription: "Gươm báu trả lại hồ xanh, ngàn năm còn đó bóng hình Rùa Thần.",
            historicalContext: "Thế kỷ XV, đất nước bị giặc Minh đô hộ. Lê Lợi phất cờ khởi nghĩa Lam Sơn...",
            culturalSignificance: "Hồ Gươm không chỉ là cảnh đẹp mà còn là linh hồn của thủ đô Hà Nội.",
            images: ["/src/assets/images/products/hero_cookies.png", "/src/assets/images/products/cookie_gift_boxes.png"]
          },
          {
            id: 2,
            name: "Kiến trúc Chùa Một Cột",
            image: "/src/assets/images/products/cookie_one_pillar.png",
            type: "STORY",
            currentLocation: "Ba Đình",
            dynasty: "Nhà Lý",
            description: "Công trình kiến trúc độc đáo tái hiện hình ảnh bông sen nở giữa hồ, mang đậm triết lý nhân sinh và sự thanh cao thoát tục.",
            shortDescription: "Đóa sen nghìn tuổi giữa lòng Hà Nội.",
            historicalContext: "Vua Lý Thái Tông nằm mộng thấy Phật Bà Quan Âm dắt tay lên tòa sen...",
            culturalSignificance: "Biểu tượng tâm linh và kiến trúc độc nhất vô nhị của Việt Nam.",
            images: ["/src/assets/images/products/cookie_one_pillar.png", "/src/assets/images/products/cookie_gift_boxes.png"]
          }
        ];
        state.currentItem = mocks.find(m => m.id === id) as any || mocks[0];
      })
      .addCase(fetchArtifactById.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Lỗi khi tải chi tiết';
      })
      .addCase(createArtifact.fulfilled, (state, action) => {
        if (action.payload) {
          state.items.unshift(action.payload);
        }
      })
      .addCase(updateArtifact.fulfilled, (state, action) => {
        if (!action.payload) return;
        const index = state.items.findIndex(item => item.id === action.payload!.id);
        if (index !== -1) {
          state.items[index] = action.payload!;
        }
        if (state.currentItem?.id === action.payload!.id) {
          state.currentItem = action.payload!;
        }
      })
      .addCase(deleteArtifact.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        if (state.currentItem?.id === action.payload) {
          state.currentItem = null;
        }
      });
  },
});

export const { setFilters, clearFilters, clearCurrentItem, clearError } = artifactSlice.actions;
export default artifactSlice.reducer;