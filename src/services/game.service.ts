import type {
  GameProgress,
  Chapter,
  Level,
  Screen,
  LeaderboardEntry,
  Badge,
  Achievement,
  CompleteLevelResponse,
} from "@/types/game.types";
import {
  MOCK_CHAPTERS,
  MOCK_LEVELS,
  MOCK_PROGRESS,
  mockStartLevel,
  mockNavigateToNextScreen,
  mockSubmitAnswer,
  mockSubmitTimeline,
  mockCompleteLevel,
} from "./mock-game-data";

class GameService {
  async getProgress(): Promise<GameProgress> {
    return MOCK_PROGRESS;
  }

  async getChapters(): Promise<Chapter[]> {
    return MOCK_CHAPTERS;
  }

  async getChapterDetail(id: number): Promise<Chapter> {
    return MOCK_CHAPTERS.find(c => c.id === id) || MOCK_CHAPTERS[0];
  }

  async unlockChapter(_id: number): Promise<{ success: boolean; message: string; data: any }> {
    return { success: true, message: "Chapter unlocked statically", data: {} };
  }

  async getLevelsByChapter(chapterId: number): Promise<Level[]> {
    return MOCK_LEVELS.filter(l => l.chapterId === chapterId).map(l => ({ ...l, screens: undefined }));
  }

  async getLevelDetail(id: number): Promise<Level> {
    const level = MOCK_LEVELS.find(l => l.id === id);
    if (level) return { ...level, screens: undefined };
    throw new Error("Level not found");
  }

  async startLevel(id: number): Promise<{ sessionId: number; level: Level; currentScreen: Screen }> {
    return mockStartLevel(id);
  }

  async navigateToNextScreen(sessionId: number): Promise<any> {
    return mockNavigateToNextScreen(sessionId);
  }

  async submitAnswer(sessionId: number, answerId: string | string[]): Promise<any> {
    return mockSubmitAnswer(sessionId, answerId);
  }

  async submitTimeline(sessionId: number, eventOrder: string[]): Promise<any> {
    return mockSubmitTimeline(sessionId, eventOrder);
  }

  async collectClue(_levelId: number, clueId: string): Promise<any> {
    return {
      item: { id: clueId, name: "Static Item", factPopup: "Mock Fact" },
      pointsEarned: 10,
      totalScore: 10,
      progress: { collected: 1, required: 1, allCollected: true }
    };
  }

  async completeLevel(levelId: number, score: number, timeSpent: number): Promise<CompleteLevelResponse> {
    return mockCompleteLevel(levelId, score, timeSpent);
  }

  async getLeaderboard(_type: string = "points", _limit: number = 20): Promise<LeaderboardEntry[]> {
    return [];
  }

  async claimDailyReward(): Promise<{ coins: number; petals: number }> {
    return { coins: 10, petals: 1 };
  }

  async resetUserScore(_userId: number): Promise<{ success: boolean; message: string }> {
    return { success: true, message: "Reset" };
  }

  async getMuseum(): Promise<any> {
    return {
      isOpen: true, level: 1, incomePerHour: 0, totalIncomeGenerated: 0, pendingIncome: 0,
      hoursAccumulated: 0, capped: false, characters: [], artifacts: [], views: 0,
      canCollect: false, nextCollectionIn: ""
    };
  }

  async toggleMuseum(isOpen: boolean): Promise<any> {
    return { isOpen, incomePerHour: 0 };
  }

  async collectMuseumIncome(): Promise<any> {
    return { collected: 0, totalCoins: 0, totalMuseumIncome: 0, nextCollectionIn: "" };
  }

  async getBadges(): Promise<Badge[]> {
    return [];
  }

  async getAchievements(): Promise<Achievement[]> {
    return [];
  }

  async getShopItems(): Promise<any[]> {
    return [];
  }

  async purchaseItem(itemId: number, quantity: number = 1): Promise<any> {
    return { item: { id: itemId, name: "Item", type: "item" }, quantity, totalCost: 0, remainingCoins: 100 };
  }

  async getInventory(): Promise<any> {
    return { items: [] };
  }

  async useItem(itemId: number, _targetId?: number): Promise<any> {
    return { item: { id: itemId, name: "Used Item" }, effect: "None" };
  }

  async scanObject(_code: string, _latitude?: number, _longitude?: number): Promise<any> {
    return {
      artifact: { id: 1, name: "Mock Artifact", description: "Mock", image: "" },
      rewards: { coins: 10, petals: 1 },
      newTotals: { coins: 100, petals: 10 },
      isNewDiscovery: false
    };
  }

  async checkIn(_locationId: number): Promise<any> {
    return { pointsEarned: 10, locationName: "Mock Location", totalCheckins: 1 };
  }

  async getScanHistory(): Promise<any> {
    return { history: [], stats: { totalCheckins: 0, totalArtifacts: 0, uniqueSites: 0, totalCoinsEarned: 0, totalPetalsEarned: 0 } };
  }

  async useHintCharge(_levelId: number): Promise<any> {
    return { success: true, hint: "This is a static mock hint.", remainingCharges: 3 };
  }

  async getAll(..._args: any[]): Promise<any> {
    return { success: true, data: MOCK_LEVELS };
  }

  async create(_data: any): Promise<any> {
    return { success: true, data: {} };
  }

  async update(_id: number | string, _data: any): Promise<any> {
    return { success: true, data: {} };
  }

  async delete(_id: number | string): Promise<any> {
    return { success: true, data: {} };
  }
}

export const gameService = new GameService();
export default gameService;
