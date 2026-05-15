export interface Exhibition {
  id: number;
  name: string;
  status: string;
  description?: string;
  image?: string;
  startDate?: string;
  endDate?: string;
  curator?: string;
  views?: number;
  rating?: number;
  totalReviews?: number;
  theme?: string;
  isPermanent?: boolean;
  createdBy?: number | string;
  isActive?: boolean;
  artifactIds?: number[];
}

const mockExhibition: Exhibition = {
  id: 1,
  name: "Mock Exhibition",
  status: "active",
  description: "Mock exhibition description",
  image: "",
  startDate: new Date().toISOString(),
  endDate: new Date().toISOString(),
  curator: "SEN",
  views: 0,
  rating: 0,
  totalReviews: 0,
  theme: "",
  isPermanent: false,
};

const exhibitionService = {
  getExhibitions: async () => ({ items: [], total: 0 }),
  getExhibitionById: async () => mockExhibition,
  getAll: async (_params?: any) => ({ success: true, data: [], pagination: { total: 0 } }),
  getById: async (_id: number | string) => ({ success: true, data: mockExhibition }),
};

export default exhibitionService;
