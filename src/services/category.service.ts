export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

const categoryService = {
  getCategories: async () => ([] as Category[]),
  getAll: async (..._args: any[]) => ({ success: true, data: [] as Category[] }),
};

export default categoryService;
