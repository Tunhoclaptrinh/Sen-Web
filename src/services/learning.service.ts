export interface LearningModule { id: number; title: string; thumbnail?: string; isCompleted: boolean; }
export default {
  getModules: async () => ({ items: [], total: 0 }),
  getModuleById: async () => ({ id: 1, title: 'Mock Module', isCompleted: false }),
  startModule: async () => ({}),
  completeModule: async () => ({}),
};
