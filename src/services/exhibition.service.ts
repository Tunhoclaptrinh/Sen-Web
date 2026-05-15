export interface Exhibition {
  id: number;
  name: string;
  description: string;
  image?: string;
  status: string;
  isActive: boolean;
  startDate: string;
  endDate: string;
  isPermanent: boolean;
  curator?: string;
  theme?: string;
  artifactIds?: number[];
  views?: number;
  rating?: number;
  totalReviews?: number;
  createdBy?: number;
}

const exhibitionService = {
  getExhibitions: async (..._args: any[]) => ({ success: true, items: [] as Exhibition[], total: 0 }),
  getAll: async (..._args: any[]) => ({ success: true, data: [] as Exhibition[], items: [] as Exhibition[], total: 0 }),
  getExhibitionById: async (..._args: any[]) => ({ 
    success: true, 
    data: { 
      id: 1, name: 'Mock', description: '', status: 'published', isActive: true, 
      startDate: new Date().toISOString(), endDate: new Date().toISOString(), isPermanent: false 
    } as Exhibition 
  }),
  getById: async (id: number) => ({ 
    success: true, 
    data: { 
      id: id, name: 'Mock Exhibition', description: 'Description', status: 'published', isActive: true, 
      startDate: new Date().toISOString(), endDate: new Date().toISOString(), isPermanent: false,
      views: 0, rating: 0, totalReviews: 0
    } as Exhibition 
  }),
};

export default exhibitionService;
