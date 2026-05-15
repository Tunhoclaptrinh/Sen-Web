export interface Exhibition { id: number; title: string; status: string; }
export default {
  getExhibitions: async () => ({ items: [], total: 0 }),
  getExhibitionById: async () => ({ id: 1, title: 'Mock', status: 'active' }),
};
