const historyService = {
  getHistory: async (..._args: any[]) => ({ success: true, data: [] as any[], items: [] as any[], total: 0, pagination: { total: 0 } }),
  getAll: async (..._args: any[]) => ({ success: true, data: [] as any[], items: [] as any[], total: 0, pagination: { total: 0 } }),
  getById: async (..._args: any[]) => ({ success: true, data: {} as any }),
  getByIds: async (..._args: any[]) => ({ success: true, data: [] as any[] }),
  recordView: async (..._args: any[]) => ({ success: true, data: {} }),
  incrementViews: async (..._args: any[]) => ({ success: true, data: {} }),
  clearHistory: async (..._args: any[]) => ({ success: true, data: {} }),
  getRelated: async (..._args: any[]) => ({ success: true, data: [] as any[] }),
};

export default historyService;
