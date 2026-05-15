export interface FavoriteStats { totalFavorites: number }
export default {
  getFavorites: async () => ({ items: [], total: 0 }),
  addFavorite: async () => ({}),
  removeFavorite: async () => ({}),
  checkFavorite: async () => false,
  getFavoriteStats: async () => ({ totalFavorites: 0 }),
};
