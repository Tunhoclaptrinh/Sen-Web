export interface LearningQuizQuestion {
  id?: number | string;
  question: string;
  options: string[];
  point?: number;
  correctAnswer?: number;
}

export interface LearningQuiz {
  title?: string;
  questions: LearningQuizQuestion[];
  passingScore?: number;
  timeLimit?: number;
}

export interface LearningModule {
  id: number;
  title: string;
  description?: string;
  thumbnail?: string;
  isCompleted: boolean;
  estimatedDuration?: number;
  difficulty?: string;
  score?: number;
  passingScore?: number;
  reviewCount?: number;
  maxReviewRewards?: number;
  rewardPoints?: number;
  rewardCoins?: number;
  rewardPetals?: number;
  reviewRewardPoints?: number;
  reviewRewardCoins?: number;
  reviewRewardPetals?: number;
  contentType?: "video" | "interactive";
  contentUrl?: string;
  quiz?: LearningQuiz;
}

export interface LearningPathResponse {
  data: LearningModule[];
  progress?: {
    total?: number;
    completed?: number;
    percentage?: number;
  };
}

export interface CompleteLearningResponse {
  success: boolean;
  data: {
    passed: boolean;
    score: number;
    pointsEarned: number;
  };
}

const learningService = {
  getModules: async () => ({ items: [] as LearningModule[], total: 0 }),
  getModuleById: async () => ({ id: 1, title: "Mock Module", isCompleted: false } as LearningModule),
  getLearningPath: async (): Promise<LearningPathResponse> => ({ data: [], progress: { total: 0, completed: 0, percentage: 0 } }),
  getModuleDetail: async (moduleId: number) => ({ id: moduleId, title: "Mock Module", isCompleted: false } as LearningModule),
  getPaths: async (_params?: any) => ([] as Array<{ id: number; title: string }>),
  getPathDetail: async (_pathId: number) => ({ id: _pathId, title: "" }),
  enrollPath: async (_pathId: number) => ({ success: true }),
  getEnrolledPaths: async () => ([] as Array<{ id: number; title: string }>),
  getProgress: async (_pathId: number) => (0),
  submitQuiz: async (_pathId: number, _moduleId: number, _answers: Record<number, number>) => ({ score: 0 }),
  startModule: async (_moduleId?: number) => ({}),
  completeModule: async (_moduleId?: number, _payload?: any): Promise<CompleteLearningResponse> => ({
    success: true,
    data: { passed: true, score: 100, pointsEarned: 0 },
  }),
};

export default learningService;
