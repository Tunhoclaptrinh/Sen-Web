export interface Category { id: number; name: string; slug: string; description: string; }
export default {
  getCategories: async () => [],
  getAll: async (_params?: any) => ({ success: true, data: [] }),
};
