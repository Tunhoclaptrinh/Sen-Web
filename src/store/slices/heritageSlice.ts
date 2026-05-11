import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import heritageService from '../../services/heritage.service';
import type { HeritageSite, HeritageSearchParams, QueryParams } from '@/types';

interface HeritageState {
  items: HeritageSite[];
  currentItem: HeritageSite | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filters: HeritageSearchParams;
}

const initialState: HeritageState = {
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
export const fetchHeritageSites = createAsyncThunk(
  'heritage/fetchAll',
  async (params: QueryParams | undefined, { rejectWithValue }) => {
    try {
      const response = await heritageService.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchHeritageSiteById = createAsyncThunk(
  'heritage/fetchById',
  async (id: number | string, { rejectWithValue }) => {
    try {
      const response = await heritageService.getById(id);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const searchHeritageSites = createAsyncThunk(
  'heritage/search',
  async ({ query, params }: { query: string; params: QueryParams }, { rejectWithValue }) => {
    try {
      const response = await heritageService.search(query, params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchNearbyHeritageSites = createAsyncThunk(
  'heritage/fetchNearby',
  async ({ latitude, longitude, radius, params }: { latitude: number; longitude: number; radius: number; params?: QueryParams }, { rejectWithValue }) => {
    try {
      const response = await heritageService.getNearby(latitude, longitude, radius, params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createHeritageSite = createAsyncThunk(
  'heritage/create',
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await heritageService.create(data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateHeritageSite = createAsyncThunk(
  'heritage/update',
  async ({ id, data }: { id: number | string; data: any }, { rejectWithValue }) => {
    try {
      const response = await heritageService.update(id, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteHeritageSite = createAsyncThunk(
  'heritage/delete',
  async (id: number | string, { rejectWithValue }) => {
    try {
      await heritageService.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const heritageSlice = createSlice({
  name: 'heritage',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<HeritageSearchParams>) => {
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
      // Fetch all
      .addCase(fetchHeritageSites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHeritageSites.fulfilled, (state, _action) => {
        state.loading = false;
        // Mocking for renovation
        state.items = [
          {
            id: 1,
            name: "Bánh Quy Khuê Văn Các",
            image: "/src/assets/images/products/cookie_one_pillar.png",
            type: "MONUMENT",
            rating: 4.9,
            totalReviews: 128,
            region: "Văn Miếu",
            unescoListed: true,
            description: "Mẫu bánh quy biểu tượng cho trí tuệ và truyền thống hiếu học của dân tộc. Từng đường nét kiến trúc của Khuê Văn Các được tái hiện tỉ mỉ trên lớp vỏ bánh giòn tan, thơm mùi bơ Pháp.",
            ticketPrice: 150000,
            address: "Văn Miếu - Quốc Tử Giám, Đống Đa, Hà Nội"
          },
          {
            id: 2,
            name: "Bánh Quy Tháp Rùa",
            image: "/src/assets/images/products/hero_cookies.png",
            type: "TEMPLE",
            rating: 4.8,
            totalReviews: 95,
            region: "Hoàn Kiếm",
            description: "Vị bơ béo ngậy kết hợp cùng hình ảnh Tháp Rùa cổ kính giữa lòng Hà Nội. Sản phẩm là sự kết hợp hoàn hảo giữa ẩm thực hiện đại và biểu tượng văn hóa ngàn năm.",
            ticketPrice: 150000,
            address: "Hồ Hoàn Kiếm, Hà Nội"
          },
          {
            id: 3,
            name: "Bánh Quy Chùa Một Cột",
            image: "/src/assets/images/products/cookie_gift_boxes.png",
            type: "TEMPLE",
            rating: 5.0,
            totalReviews: 210,
            region: "Ba Đình",
            description: "Đóa sen nở trên mặt nước được tái hiện tinh xảo trên từng miếng bánh quy. Hương vị thanh tao, ngọt dịu như chính tâm hồn người Tràng An.",
            ticketPrice: 180000,
            address: "Chùa Một Cột, Ba Đình, Hà Nội"
          },
          {
            id: 4,
            name: "Bánh Quy Hoàng Thành",
            image: "/src/assets/images/products/cookie_one_pillar.png",
            type: "HISTORIC_BUILDING",
            rating: 4.7,
            totalReviews: 64,
            region: "Hoàng Diệu",
            description: "Mang hương vị Cốm Hà Nội đặc trưng, gói gọn tinh hoa nghìn năm văn hiến. Mỗi hộp bánh là một chuyến hành trình về với cội nguồn lịch sử.",
            ticketPrice: 165000,
            address: "Hoàng Thành Thăng Long, Hà Nội"
          }
        ] as any;
        state.pagination = {
          page: 1,
          limit: 10,
          total: 4,
          totalPages: 1,
        };
      })
      .addCase(fetchHeritageSites.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Lỗi khi tải dữ liệu';
      })
      // Fetch by ID
      .addCase(fetchHeritageSiteById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHeritageSiteById.fulfilled, (state, action) => {
        state.loading = false;
        // Mock current item if id matches
        const id = Number(action.meta.arg);
        const mocks = [
          {
            id: 1,
            name: "Bánh Quy Khuê Văn Các",
            image: "/src/assets/images/products/cookie_one_pillar.png",
            type: "MONUMENT",
            rating: 4.9,
            totalReviews: 128,
            region: "Văn Miếu",
            unescoListed: true,
            description: "Mẫu bánh quy biểu tượng cho trí tuệ và truyền thống hiếu học của dân tộc. Từng đường nét kiến trúc của Khuê Văn Các được tái hiện tỉ mỉ trên lớp vỏ bánh giòn tan, thơm mùi bơ Pháp.",
            shortDescription: "Biểu tượng trí tuệ Hà Thành giòn tan vị bơ.",
            ticketPrice: 150000,
            address: "Văn Miếu - Quốc Tử Giám, Đống Đa, Hà Nội",
            images: ["/src/assets/images/products/cookie_one_pillar.png", "/src/assets/images/products/cookie_gift_boxes.png"],
            historicalContext: "Khuê Văn Các được xây dựng năm 1805 dưới thời vua Gia Long, là nơi hội tụ tinh hoa đạo học.",
            culturalSignificance: "Ngày nay, hình ảnh này đại diện cho sự hiếu học và khát vọng vươn tới tầm cao tri thức."
          },
          {
            id: 2,
            name: "Bánh Quy Tháp Rùa",
            image: "/src/assets/images/products/hero_cookies.png",
            type: "TEMPLE",
            rating: 4.8,
            totalReviews: 95,
            region: "Hoàn Kiếm",
            description: "Vị bơ béo ngậy kết hợp cùng hình ảnh Tháp Rùa cổ kính giữa lòng Hà Nội. Sản phẩm là sự kết hợp hoàn hảo giữa ẩm thực hiện đại và biểu tượng văn hóa ngàn năm.",
            shortDescription: "Tâm điểm văn hóa Thăng Long trong từng thớ bánh.",
            ticketPrice: 150000,
            address: "Hồ Hoàn Kiếm, Hà Nội",
            images: ["/src/assets/images/products/hero_cookies.png", "/src/assets/images/products/cookie_gift_boxes.png"],
            historicalContext: "Tháp Rùa đứng sừng sững giữa hồ Gươm, gắn liền với huyền tích Lê Lợi trả gươm báu.",
            culturalSignificance: "Biểu tượng của lòng yêu nước và khát vọng hòa bình của dân tộc Việt Nam."
          }
        ];
        state.currentItem = mocks.find(m => m.id === id) as any || mocks[0];
      })
      .addCase(fetchHeritageSiteById.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Lỗi khi tải chi tiết';
      })
      // Search
      .addCase(searchHeritageSites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchHeritageSites.fulfilled, (state, action) => {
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
      .addCase(searchHeritageSites.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Lỗi khi tìm kiếm';
      })
      // Create
      .addCase(createHeritageSite.fulfilled, (state, action) => {
        if (action.payload) {
          state.items.unshift(action.payload);
        }
      })
      // Update
      .addCase(updateHeritageSite.fulfilled, (state, action) => {
        if (!action.payload) return;
        const index = state.items.findIndex(item => item.id === action.payload!.id);
        if (index !== -1) {
          state.items[index] = action.payload!;
        }
        if (state.currentItem?.id === action.payload!.id) {
          state.currentItem = action.payload!;
        }
      })
      // Delete
      .addCase(deleteHeritageSite.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        if (state.currentItem?.id === action.payload) {
          state.currentItem = null;
        }
      });
  },
});

export const { setFilters, clearFilters, clearCurrentItem, clearError } = heritageSlice.actions;
export default heritageSlice.reducer;
