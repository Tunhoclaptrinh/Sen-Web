export interface FavoriteStats { totalFavorites: number; total: number; byType?: Record<string, number>; }

const favoriteService = {
  getFavorites: async (..._args: any[]) => ({ success: true, data: [] as any[], items: [] as any[], total: 0 }),
  getAll: async (..._args: any[]) => ({ success: true, data: [] as any[], items: [] as any[], total: 0 }),
  addFavorite: async (..._args: any[]) => ({ success: true, data: {} }),
  add: async (..._args: any[]) => ({ success: true, data: {} }),
  removeFavorite: async (..._args: any[]) => ({ success: true, data: {} }),
  remove: async (..._args: any[]) => ({ success: true, data: {} }),
  checkFavorite: async (..._args: any[]) => ({ success: true, data: { isFavorited: false } }),
  check: async (..._args: any[]) => ({ success: true, data: { isFavorited: false } }),
  toggle: async (..._args: any[]) => ({ success: true, data: { isFavorited: true }, message: "Toggled" }),
  getFavoriteStats: async (..._args: any[]) => ({ success: true, data: { totalFavorites: 0, total: 0, byType: { heritageSite: 0, artifact: 0, exhibition: 0, article: 0 } } }),
  getStats: async (..._args: any[]) => ({ success: true, data: { totalFavorites: 0, total: 0, byType: { heritageSite: 0, artifact: 0, exhibition: 0, article: 0 } } }),
};

export default favoriteService;
