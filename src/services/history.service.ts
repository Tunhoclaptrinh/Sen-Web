import { HistoryArticle } from "@/types";

const historyService = {
  getHistory: async () => ({ 
    success: true, 
    data: [] as HistoryArticle[], 
    pagination: { page: 1, limit: 10, total: 0 } 
  }),
  getAll: async (_params?: any) => ({ 
    success: true, 
    data: [] as HistoryArticle[], 
    pagination: { page: 1, limit: 10, total: 0 } 
  }),
  getById: async (id: number | string): Promise<{ success: boolean; data: HistoryArticle }> => ({ 
    success: true, 
    data: { 
      id: Number(id), 
      title: 'Mock Article', 
      content: 'Nội dung bài viết lịch sử...', 
      isActive: true,
      isFeatured: false,
      views: 0,
      relatedHistoryIds: [1, 2], 
      relatedHeritage: [], 
      relatedArtifacts: [], 
      relatedProducts: [],
      author: 'Admin',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    } 
  }),
  getByIds: async (ids: (number | string)[]) => ({ 
    success: true, 
    data: ids.map(id => ({ 
      id: Number(id), 
      title: `Bài viết ${id}`,
      content: 'Nội dung...',
      isActive: true,
      isFeatured: false,
      views: 0,
      author: 'Admin',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })) as HistoryArticle[], 
    pagination: { page: 1, limit: ids.length, total: ids.length } 
  }),
  getRelated: async (_id: number | string, _limit?: number) => ({ 
    success: true, 
    data: [] as HistoryArticle[], 
    pagination: { page: 1, limit: 10, total: 0 } 
  }),
  incrementViews: async (_id: number | string) => ({ success: true }),
  recordView: async () => ({ success: true }),
  clearHistory: async () => ({ success: true }),
};

export default historyService;
