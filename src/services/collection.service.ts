const MOCK_COLLECTION = {
  id: 1,
  userId: 1,
  name: "Mock Collection",
  description: "Mock Description",
  items: [],
  totalItems: 0,
  isPublic: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const collectionService = {
  getUserCollections: async (..._args: any[]) => ({ success: true, data: [MOCK_COLLECTION], items: [MOCK_COLLECTION], total: 1 }),
  getAll: async (..._args: any[]) => ({ success: true, data: [MOCK_COLLECTION], items: [MOCK_COLLECTION], total: 1 }),
  getCollectionById: async (..._args: any[]) => ({ success: true, data: MOCK_COLLECTION }),
  getById: async (..._args: any[]) => ({ success: true, data: MOCK_COLLECTION }),
  createCollection: async (..._args: any[]) => ({ success: true, data: MOCK_COLLECTION, message: "Created" }),
  create: async (..._args: any[]) => ({ success: true, data: MOCK_COLLECTION, message: "Created" }),
  updateCollection: async (..._args: any[]) => ({ success: true, data: MOCK_COLLECTION, message: "Updated" }),
  update: async (..._args: any[]) => ({ success: true, data: MOCK_COLLECTION, message: "Updated" }),
  deleteCollection: async (..._args: any[]) => ({ success: true, data: {}, message: "Deleted" }),
  delete: async (..._args: any[]) => ({ success: true, data: {}, message: "Deleted" }),
  addItemToCollection: async (..._args: any[]) => ({ success: true, data: MOCK_COLLECTION, message: "Added" }),
  addItem: async (..._args: any[]) => ({ success: true, data: MOCK_COLLECTION, message: "Added" }),
  removeItemFromCollection: async (..._args: any[]) => ({ success: true, data: MOCK_COLLECTION, message: "Removed" }),
  removeItem: async (..._args: any[]) => ({ success: true, data: MOCK_COLLECTION, message: "Removed" }),
};

export default collectionService;
