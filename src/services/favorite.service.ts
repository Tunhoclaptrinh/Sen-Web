export interface FavoriteStats { total: number; byType: Record<string, number> }
export default {
  getFavorites: async () => ({ items: [], total: 0 }),
  addFavorite: async () => ({}),
  removeFavorite: async () => ({}),
  checkFavorite: async () => false,
  add: async (_type?: string, _id?: number | string) => ({ success: true }),
  remove: async (_type?: string, _id?: number | string) => ({ success: true }),
  check: async (_type?: string, _id?: number | string) => ({ success: true, data: { isFavorited: false } }),
  toggle: async (_type?: string, _id?: number | string) => ({ success: true, data: { isFavorited: false }, message: "" }),
  getStats: async () => ({ success: true, data: { total: 0, byType: { heritageSite: 0, artifact: 0, exhibition: 0, article: 0 } } }),
  getAll: async (_params?: any) => ({ success: true, data: [], pagination: { total: 0 } }),
  getFavoriteStats: async () => ({ totalFavorites: 0 }),
};
