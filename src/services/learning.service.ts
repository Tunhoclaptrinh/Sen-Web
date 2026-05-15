export interface LearningModule {
  id: number;
  title: string;
  description: string;
  type: 'article' | 'quiz' | 'video';
  duration: string;
  order: number;
  isCompleted: boolean;
  pathId: number;
  createdAt: string;
  quiz?: any;
  thumbnail?: string;
  estimatedDuration?: number;
  score?: number;
  passingScore?: number;
  difficulty?: string;
  rewardPoints?: number;
  rewardCoins?: number;
  rewardPetals?: number;
  reviewRewardPoints?: number;
  reviewRewardCoins?: number;
  reviewRewardPetals?: number;
  reviewCount?: number;
  maxReviewRewards?: number;
  contentType?: string;
  contentUrl?: string;
}

export interface LearningPath {
  id: number;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  modules: LearningModule[];
  enrolledCount: number;
  rating: number;
  category: string;
  createdAt: string;
}

const MOCK_MODULE: LearningModule = {
  id: 1, title: 'Mock Module', description: '', type: 'article' as const, duration: '', order: 1, isCompleted: false, pathId: 1, createdAt: '', quiz: { questions: [], timeLimit: 30, passingScore: 80 },
  thumbnail: '', estimatedDuration: 10, score: 0, passingScore: 70, difficulty: 'easy',
  rewardPoints: 10, rewardCoins: 5, rewardPetals: 1, reviewCount: 0, maxReviewRewards: 3,
  contentType: 'article', contentUrl: ''
};

const MOCK_PATH: LearningPath = {
  id: 1, title: 'Mock Path', description: '', difficulty: 'beginner' as const, duration: '', modules: [MOCK_MODULE], enrolledCount: 0, rating: 0, category: '', createdAt: ''
};

export const learningService = {
  getPaths: async (..._args: any[]) => ([MOCK_PATH]),
  getLearningPath: async (..._args: any[]) => ({
    success: true,
    data: [MOCK_MODULE],
    progress: { total: 1, completed: 0, percentage: 0 }
  }),
  getPathDetail: async (id: any) => ({ ...MOCK_PATH, id: Number(id) }),
  enrollPath: async (..._args: any[]) => ({ success: true, data: {} }),
  getEnrolledPaths: async (..._args: any[]) => ([MOCK_PATH]),
  getModules: async (..._args: any[]) => ({ items: [MOCK_MODULE], total: 1 }),
  getModuleById: async (id: any) => ({ ...MOCK_MODULE, id: Number(id) }),
  getModuleDetail: async (id: any) => ({ ...MOCK_MODULE, id: Number(id) }),
  startModule: async (..._args: any[]) => ({ success: true, data: {} }),
  completeModule: async (..._args: any[]) => ({ success: true, data: { passed: true, score: 100, pointsEarned: 10, coinsEarned: 5, isLevelUp: false, newLevel: 1 } }),
  getProgress: async (..._args: any[]) => ({ success: true, data: {} }),
  submitQuiz: async (..._args: any[]) => ({ success: true, data: { score: 100 } }),
};

export default learningService;
