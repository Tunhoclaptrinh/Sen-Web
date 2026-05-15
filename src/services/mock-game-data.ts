/**
 * Mock Game Data — 2 Playable Levels
 *
 * Level 1: Giới thiệu Cookie Cool Vietnam (6 screens)
 * Level 2: Tham quan Văn Miếu Quốc Tử Giám (8 screens)
 *
 * Data follows the exact same types used by the backend API:
 *   - Screen, DialogueScreen, QuizScreen, TimelineScreen, ImageViewerScreen
 *   - Chapter, Level, GameProgress, CompleteLevelResponse
 */

import type {
  Chapter,
  Level,
  Screen,
  GameProgress,
  CompleteLevelResponse,
} from "@/types/game.types";

// ─── Images (reuse existing product assets) ────────────────────────────
const IMAGES = {
  heroCookies: "/src/assets/images/products/hero_cookies.png",
  cookieOnePillar: "/src/assets/images/products/cookie_one_pillar.png",
  cookieKhueVanCac: "/src/assets/images/products/cookie_khue_van_cac_real_1778443340863.png",
  cookieGiftBoxes: "/src/assets/images/products/cookie_gift_boxes.png",
  diyKit: "/src/assets/images/products/diy_kit_real_photo_1778443070590.png",
  corpRedVelvet: "/src/assets/images/products/corp_red_velvet_real_1778443087591.png",
  // Văn Miếu — Unsplash public URLs
  vanMieu1: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Hanoi_Temple_of_Literature_%28cropped%29.jpg/1280px-Hanoi_Temple_of_Literature_%28cropped%29.jpg",
  vanMieu2: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Hanoi_Temple_of_Literature_%28cropped%29.jpg/1280px-Hanoi_Temple_of_Literature_%28cropped%29.jpg",
  khuVanCac: "https://lalago.vn/wp-content/uploads/2025/08/Khue-Van-Cac-4.jpg",
  biaTienSi: "https://bcp.cdnchinhphu.vn/thumb_w/777/Uploaded_VGP/hatheluc/20100309/P1012812.jpg",
};

// ─── Level 1 Screens: Cookie Cool Vietnam ──────────────────────────────
export const LEVEL_1_SCREENS: Screen[] = [
  // Screen 1: Welcome Dialogue
  {
    id: "l1-s1",
    type: "DIALOGUE",
    index: 0,
    isFirst: true,
    isLast: false,
    backgroundImage: IMAGES.heroCookies,
    content: [
      {
        speaker: "AI",
        text: "Xin chào! Mình là Sen — người bạn đồng hành trên hành trình khám phá văn hóa Việt Nam. Hôm nay mình sẽ giới thiệu cho bạn về Cool Vietnam, một startup sáng tạo đang kết hợp ẩm thực truyền thống với công nghệ hiện đại!",
        emotion: "happy",
      },
      {
        speaker: "AI",
        text: "Cool Vietnam ra đời từ ý tưởng rất đơn giản: Làm sao để du khách mang một mảnh Hà Nội về nhà? Câu trả lời là những chiếc bánh quy tạo hình danh lam thắng cảnh — vừa ngon vừa mang câu chuyện văn hóa.",
        emotion: "normal",
      },
    ],
  },
  // Screen 2: Hero Cookies Image
  {
    id: "l1-s2",
    type: "IMAGE_VIEWER",
    index: 1,
    isFirst: false,
    isLast: false,
    backgroundImage: IMAGES.heroCookies,
    content: {
      title: "Bộ sưu tập Bánh Quy Di Sản",
      description:
        "Mỗi chiếc bánh quy là một tác phẩm nghệ thuật thu nhỏ, tái hiện những công trình kiến trúc biểu tượng của Hà Nội như Khuê Văn Các, Tháp Rùa, Chùa Một Cột và Hoàng Thành Thăng Long. Được làm từ bơ Pháp thượng hạng và bột mì cao cấp, mỗi chiếc bánh mang hương vị tinh tế và câu chuyện nghìn năm.",
      imageUrl: IMAGES.heroCookies,
    },
  },
  // Screen 3: Solutions Dialogue
  {
    id: "l1-s3",
    type: "DIALOGUE",
    index: 2,
    isFirst: false,
    isLast: false,
    backgroundImage: IMAGES.cookieGiftBoxes,
    content: [
      {
        speaker: "AI",
        text: "Nhưng Cool Vietnam không chỉ dừng ở bánh quy! Chúng tôi đang xây dựng một hệ sinh thái trải nghiệm văn hóa số với 3 giải pháp công nghệ:",
        emotion: "normal",
      },
      {
        speaker: "AI",
        text: "🎮 Gamification — Quét mã QR trên hộp bánh để mở ra những chương hồi lịch sử tương tác. Người chơi trả lời câu đố, sắp xếp sự kiện lịch sử, và thu thập huy hiệu di sản!",
        emotion: "happy",
      },
      {
        speaker: "AI",
        text: "🏛️ 3D/AR — Chiêm ngưỡng mô hình 3D của các công trình di sản ngay trên điện thoại. Chĩa camera vào hộp bánh là Khuê Văn Các 'mọc' lên trước mắt bạn!",
        emotion: "happy",
      },
      {
        speaker: "AI",
        text: "🗺️ Digital Storytelling — Mỗi chiếc bánh gắn liền với một câu chuyện lịch sử được kể theo phong cách tương tác, có nhân vật dẫn chuyện và hình ảnh sống động.",
        emotion: "normal",
      },
    ],
  },
  // Screen 4: Gift Boxes Image
  {
    id: "l1-s4",
    type: "IMAGE_VIEWER",
    index: 3,
    isFirst: false,
    isLast: false,
    backgroundImage: IMAGES.cookieGiftBoxes,
    content: {
      title: "Set Quà Tặng Doanh Nghiệp",
      description:
        "Cool Vietnam cung cấp giải pháp quà tặng văn hóa cho doanh nghiệp: từ hộp nhung đỏ cao cấp, lụa tơ tằm đến sơn mài khảm trai. Mỗi set quà không chỉ là món quà — mà là câu chuyện về bản sắc Việt Nam, giúp thương hiệu ghi dấu ấn đẳng cấp và ý nghĩa.",
      imageUrl: IMAGES.cookieGiftBoxes,
    },
  },
  // Screen 5: Quiz
  {
    id: "l1-s5",
    type: "QUIZ",
    index: 4,
    isFirst: false,
    isLast: false,
    backgroundImage: IMAGES.heroCookies,
    potentialScore: 100,
    question: "Bánh quy của Cool Vietnam tái hiện hình ảnh gì?",
    description: "Chọn đáp án đúng nhất",
    options: [
      { text: "Các loại hoa đặc trưng Việt Nam", isCorrect: false },
      { text: "Danh lam thắng cảnh Hà Nội", isCorrect: true },
      { text: "Các món ăn đường phố Sài Gòn", isCorrect: false },
      { text: "Trang phục truyền thống các dân tộc", isCorrect: false },
    ],
  } as any,
  // Screen 6: Closing Dialogue
  {
    id: "l1-s6",
    type: "DIALOGUE",
    index: 5,
    isFirst: false,
    isLast: true,
    backgroundImage: IMAGES.cookieKhueVanCac,
    content: [
      {
        speaker: "AI",
        text: "Tuyệt vời! Bạn đã hiểu về sứ mệnh của Cool Vietnam rồi đó. Mỗi chiếc bánh quy không chỉ là ẩm thực — mà là cầu nối đưa di sản đến gần hơn với mọi người.",
        emotion: "happy",
      },
      {
        speaker: "AI",
        text: "Ở màn tiếp theo, mình sẽ dẫn bạn đến thăm Văn Miếu – Quốc Tử Giám, nơi đặt nền móng cho truyền thống hiếu học của cả dân tộc. Sẵn sàng chưa? 🏛️",
        emotion: "happy",
      },
    ],
  },
];

// ─── Level 2 Screens: Văn Miếu Quốc Tử Giám ──────────────────────────
export const LEVEL_2_SCREENS: Screen[] = [
  // Screen 1: Introduction Dialogue
  {
    id: "l2-s1",
    type: "DIALOGUE",
    index: 0,
    isFirst: true,
    isLast: false,
    backgroundImage: IMAGES.vanMieu1,
    content: [
      {
        speaker: "AI",
        text: "Chào mừng bạn đến với Văn Miếu – Quốc Tử Giám! Đây là một trong những di tích lịch sử văn hóa quan trọng bậc nhất của Thủ đô Hà Nội và của cả Việt Nam.",
        emotion: "happy",
      },
      {
        speaker: "AI",
        text: "Văn Miếu được xây dựng vào năm 1070 dưới triều vua Lý Thánh Tông, ban đầu là nơi thờ Khổng Tử và các bậc hiền triết. Đây là biểu tượng cho truyền thống hiếu học của dân tộc Việt Nam suốt gần 1000 năm.",
        emotion: "normal",
      },
    ],
  },
  // Screen 2: Khuê Văn Các Image
  {
    id: "l2-s2",
    type: "IMAGE_VIEWER",
    index: 1,
    isFirst: false,
    isLast: false,
    backgroundImage: IMAGES.khuVanCac,
    content: {
      title: "Khuê Văn Các — Biểu tượng Trí tuệ Hà Thành",
      description:
        "Khuê Văn Các (Gác Sao Khuê) được xây dựng năm 1805 dưới triều vua Gia Long. Công trình có kiến trúc độc đáo với tầng trên là gác gỗ hình vuông, bốn mặt có cửa sổ tròn tượng trưng cho Sao Khuê — ngôi sao chủ về văn học. Khuê Văn Các ngày nay là biểu tượng chính thức của thành phố Hà Nội.",
      imageUrl: IMAGES.khuVanCac,
    },
  },
  // Screen 3: Quốc Tử Giám Dialogue
  {
    id: "l2-s3",
    type: "DIALOGUE",
    index: 2,
    isFirst: false,
    isLast: false,
    backgroundImage: IMAGES.vanMieu2,
    content: [
      {
        speaker: "AI",
        text: "Năm 1076, vua Lý Nhân Tông cho lập Quốc Tử Giám ngay bên cạnh Văn Miếu. Đây được xem là trường đại học đầu tiên của Việt Nam, ban đầu dành cho con em hoàng tộc, sau mở rộng cho nhân tài cả nước.",
        emotion: "normal",
      },
      {
        speaker: "AI",
        text: "Quốc Tử Giám đã đào tạo hàng ngàn nhân tài cho đất nước qua nhiều triều đại: Lý, Trần, Lê, Mạc... Nơi đây không chỉ dạy kinh sử mà còn rèn luyện đạo đức, nhân cách cho các bậc sĩ phu.",
        emotion: "normal",
      },
    ],
  },
  // Screen 4: Bia Tiến Sĩ Image
  {
    id: "l2-s4",
    type: "IMAGE_VIEWER",
    index: 3,
    isFirst: false,
    isLast: false,
    backgroundImage: IMAGES.vanMieu1,
    content: {
      title: "82 Tấm Bia Tiến Sĩ — Di sản Tư liệu Thế giới",
      description:
        "Năm 1484, vua Lê Thánh Tông cho dựng bia đề danh tiến sĩ đầu tiên. Tổng cộng 82 tấm bia đá khắc tên 1.307 vị tiến sĩ đỗ đạt qua 82 kỳ thi từ năm 1442 đến 1779. Mỗi tấm bia được đặt trên lưng rùa đá — biểu tượng cho sự trường tồn của tri thức. Năm 2010, UNESCO công nhận 82 bia Tiến sĩ là Di sản Tư liệu Thế giới.",
      imageUrl: IMAGES.biaTienSi,
    },
  },
  // Screen 5: Timeline
  {
    id: "l2-s5",
    type: "TIMELINE",
    index: 4,
    isFirst: false,
    isLast: false,
    backgroundImage: IMAGES.vanMieu2,
    potentialScore: 150,
    events: [
      {
        id: "evt-1070",
        title: "Xây dựng Văn Miếu",
        year: 1070,
        description: "Vua Lý Thánh Tông cho xây dựng Văn Miếu để thờ Khổng Tử.",
      },
      {
        id: "evt-1076",
        title: "Thành lập Quốc Tử Giám",
        year: 1076,
        description: "Vua Lý Nhân Tông lập Quốc Tử Giám — trường đại học đầu tiên của Việt Nam.",
      },
      {
        id: "evt-1484",
        title: "Dựng Bia Tiến Sĩ đầu tiên",
        year: 1484,
        description: "Vua Lê Thánh Tông cho khắc bia đề danh các tiến sĩ đỗ đạt.",
      },
      {
        id: "evt-1805",
        title: "Xây dựng Khuê Văn Các",
        year: 1805,
        description: "Gác Sao Khuê được xây dựng dưới triều vua Gia Long, trở thành biểu tượng Hà Nội.",
      },
    ],
    correctOrder: ["evt-1070", "evt-1076", "evt-1484", "evt-1805"],
  } as any,
  // Screen 6: Quiz 1
  {
    id: "l2-s6",
    type: "QUIZ",
    index: 5,
    isFirst: false,
    isLast: false,
    backgroundImage: IMAGES.khuVanCac,
    potentialScore: 100,
    question: "Khuê Văn Các được xây dựng vào năm nào?",
    description: "Chọn đáp án đúng",
    options: [
      { text: "1070", isCorrect: false },
      { text: "1076", isCorrect: false },
      { text: "1484", isCorrect: false },
      { text: "1805", isCorrect: true },
    ],
  } as any,
  // Screen 7: Quiz 2
  {
    id: "l2-s7",
    type: "QUIZ",
    index: 6,
    isFirst: false,
    isLast: false,
    backgroundImage: IMAGES.vanMieu1,
    potentialScore: 100,
    question: "Có bao nhiêu tấm bia tiến sĩ tại Văn Miếu?",
    description: "Chọn đáp án đúng",
    options: [
      { text: "52 tấm", isCorrect: false },
      { text: "72 tấm", isCorrect: false },
      { text: "82 tấm", isCorrect: true },
      { text: "92 tấm", isCorrect: false },
    ],
  } as any,
  // Screen 8: Closing
  {
    id: "l2-s8",
    type: "DIALOGUE",
    index: 7,
    isFirst: false,
    isLast: true,
    backgroundImage: IMAGES.vanMieu2,
    content: [
      {
        speaker: "AI",
        text: "Xuất sắc! Bạn đã hoàn thành một phần của chuyến đi tham quan Văn Miếu – Quốc Tử Giám. Gần 1000 năm lịch sử hiếu học của dân tộc được gìn giữ và tôn vinh tại nơi đây. Hãy chờ đón nhiều điều thú vị hơn từ EcomarTech nha!",
        emotion: "happy",
      },
      {
        speaker: "AI",
        text: "Và đó cũng là cảm hứng cho chiếc bánh quy Khuê Văn Các của Cool Vietnam — mỗi miếng bánh giòn tan là lời nhắc nhở về truyền thống tri thức ngàn đời. Hẹn gặp bạn ở những chuyến phiêu lưu tiếp theo! 🌸",
        emotion: "happy",
      },
    ],
  },
];

// ─── Mock Levels ───────────────────────────────────────────────────────
export const MOCK_LEVELS: Level[] = [
  {
    id: 1,
    chapterId: 1,
    name: "Giới thiệu Cookie Cool Vietnam",
    description:
      "Khám phá câu chuyện về Cool Vietnam — startup kết hợp ẩm thực truyền thống với công nghệ hiện đại để mang di sản Hà Nội đến gần hơn với mọi người.",
    type: "story",
    difficulty: "easy",
    order: 1,
    backgroundImage: IMAGES.heroCookies,
    thumbnail: IMAGES.heroCookies,
    isCompleted: false,
    isLocked: false,
    rewards: { coins: 50, petals: 5 },
    totalScreens: LEVEL_1_SCREENS.length,
    screens: LEVEL_1_SCREENS,
  },
  {
    id: 2,
    chapterId: 1,
    name: "Tham quan Văn Miếu Quốc Tử Giám",
    description:
      "Hành trình ngược dòng lịch sử gần 1000 năm, khám phá Văn Miếu – Quốc Tử Giám, biểu tượng cho truyền thống hiếu học của dân tộc Việt Nam.",
    type: "mixed",
    difficulty: "medium",
    order: 2,
    backgroundImage: IMAGES.vanMieu1,
    thumbnail: IMAGES.vanMieu1,
    isCompleted: false,
    isLocked: false,
    rewards: { coins: 100, petals: 10 },
    totalScreens: LEVEL_2_SCREENS.length,
    screens: LEVEL_2_SCREENS,
  },
];

// ─── Mock Chapter ──────────────────────────────────────────────────────
export const MOCK_CHAPTERS: Chapter[] = [
  {
    id: 1,
    name: "Cookie Di Sản — Hương vị Hà Thành",
    description:
      "Khám phá bộ sưu tập bánh quy di sản Cool Vietnam và hành trình tham quan các địa danh văn hóa lịch sử Hà Nội.",
    theme: "Văn hóa Đại Việt",
    order: 1,
    petalState: "blooming",
    color: "#8b1d1d",
    image: IMAGES.heroCookies,
    requiredPetals: 0,
    requiredChapterId: null,
    totalLevels: 2,
    completedLevels: 0,
    completionRate: 0,
    canUnlock: true,
    isActive: true,
  },
];

// ─── Mock Progress ─────────────────────────────────────────────────────
export const MOCK_PROGRESS: GameProgress = {
  userId: 0,
  level: 1,
  totalPoints: 0,
  coins: 100,
  totalSenPetals: 10,
  hintCharges: 3,
  unlockedChapters: [1],
  completedLevels: [],
  collectedCharacters: ["sen"],
  badges: [],
  achievements: [],
  museumOpen: false,
  museumIncome: 0,
  streakDays: 0,
  lastRewardClaim: null,
  currentRank: "Tân binh",
  rankIcon: "🌱",
  nextRankName: "Thám tử Di sản",
  pointsToNextRank: 500,
  progressPercent: 0,
  stats: {
    completionRate: 0,
    chaptersUnlocked: 1,
    totalChapters: 1,
    charactersCollected: 1,
    totalBadges: 0,
  },
};

// ─── Mock Screen Map (for session navigation) ─────────────────────────
const LEVEL_SCREENS_MAP: Record<number, Screen[]> = {
  1: LEVEL_1_SCREENS,
  2: LEVEL_2_SCREENS,
};

// ─── Session State (in-memory, resets on page reload) ──────────────────
let mockSessionCounter = 1000;
const activeSessions: Record<
  number,
  {
    levelId: number;
    currentScreenIndex: number;
    score: number;
  }
> = {};

/**
 * Mock implementation of gameService.startLevel()
 */
export function mockStartLevel(levelId: number) {
  const screens = LEVEL_SCREENS_MAP[levelId];
  const level = MOCK_LEVELS.find((l) => l.id === levelId);

  if (!screens || !level) {
    throw new Error(`Level ${levelId} not found in mock data`);
  }

  const sessionId = ++mockSessionCounter;
  activeSessions[sessionId] = {
    levelId,
    currentScreenIndex: 0,
    score: 0,
  };

  return {
    sessionId,
    level: { ...level, screens: undefined }, // Don't leak all screens
    currentScreen: screens[0],
  };
}

/**
 * Mock implementation of gameService.navigateToNextScreen()
 */
export function mockNavigateToNextScreen(sessionId: number) {
  const session = activeSessions[sessionId];
  if (!session) {
    throw new Error(`Session ${sessionId} not found`);
  }

  const screens = LEVEL_SCREENS_MAP[session.levelId];
  if (!screens) {
    throw new Error(`Level ${session.levelId} screens not found`);
  }

  const nextIndex = session.currentScreenIndex + 1;

  // Level finished?
  if (nextIndex >= screens.length) {
    return {
      sessionId,
      currentScreen: screens[screens.length - 1],
      progress: {
        completedScreens: screens.length,
        totalScreens: screens.length,
        percentage: 100,
      },
      levelFinished: true,
      finalScore: session.score,
    };
  }

  session.currentScreenIndex = nextIndex;
  const currentScreen = screens[nextIndex];

  // Award points for non-interactive screens (dialogue, image viewer)
  let pointsEarned = 0;
  const previousScreen = screens[nextIndex - 1];
  if (previousScreen && (previousScreen.type === "DIALOGUE" || previousScreen.type === "IMAGE_VIEWER")) {
    pointsEarned = 10;
    session.score += pointsEarned;
  }

  return {
    sessionId,
    currentScreen,
    progress: {
      completedScreens: nextIndex,
      totalScreens: screens.length,
      percentage: Math.round((nextIndex / screens.length) * 100),
    },
    levelFinished: false,
    pointsEarned,
  };
}

/**
 * Mock implementation of gameService.submitAnswer()
 */
export function mockSubmitAnswer(_sessionId: number, answerId: string | string[]) {
  const session = activeSessions[_sessionId];
  if (!session) {
    throw new Error(`Session ${_sessionId} not found`);
  }

  const screens = LEVEL_SCREENS_MAP[session.levelId];
  const currentScreen = screens?.[session.currentScreenIndex] as any;

  if (!currentScreen || currentScreen.type !== "QUIZ") {
    throw new Error("Current screen is not a QUIZ");
  }

  // Check answer
  const answerText = Array.isArray(answerId) ? answerId : [answerId];
  const correctOptions = currentScreen.options.filter((o: any) => o.isCorrect);
  const correctTexts = correctOptions.map((o: any) => o.text);

  const isCorrect = answerText.every((a: string) => correctTexts.includes(a));
  const pointsEarned = isCorrect ? (currentScreen.potentialScore || 100) : 0;

  if (isCorrect) {
    session.score += pointsEarned;
  }

  return {
    isCorrect,
    pointsEarned,
    totalScore: session.score,
    explanation: isCorrect
      ? "Chính xác! Bạn thật giỏi! 🎉"
      : `Đáp án đúng là: ${correctTexts.join(", ")}. Hãy thử lại nhé!`,
    correctAnswer: correctTexts.join(", "),
  };
}

/**
 * Mock implementation of gameService.submitTimeline()
 */
export function mockSubmitTimeline(_sessionId: number, eventOrder: string[]) {
  const session = activeSessions[_sessionId];
  if (!session) {
    throw new Error(`Session ${_sessionId} not found`);
  }

  const screens = LEVEL_SCREENS_MAP[session.levelId];
  const currentScreen = screens?.[session.currentScreenIndex] as any;

  if (!currentScreen || currentScreen.type !== "TIMELINE") {
    throw new Error("Current screen is not a TIMELINE");
  }

  const correctOrder = currentScreen.correctOrder;
  const isCorrect =
    eventOrder.length === correctOrder.length &&
    eventOrder.every((id: string, i: number) => id === correctOrder[i]);

  const pointsEarned = isCorrect ? (currentScreen.potentialScore || 150) : 0;
  if (isCorrect) {
    session.score += pointsEarned;
  }

  return {
    isCorrect,
    pointsEarned,
    totalScore: session.score,
    correctOrder,
  };
}

/**
 * Mock implementation of gameService.completeLevel()
 */
export function mockCompleteLevel(
  levelId: number,
  score: number,
  _timeSpent: number,
): CompleteLevelResponse {
  const level = MOCK_LEVELS.find((l) => l.id === levelId);
  const rewards = level?.rewards || { coins: 50, petals: 5 };

  return {
    passed: true,
    score,
    rewards: {
      coins: rewards.coins || 50,
      petals: rewards.petals || 5,
      trophies: score,
    },
    newTotals: {
      points: MOCK_PROGRESS.totalPoints + score,
      petals: MOCK_PROGRESS.totalSenPetals + (rewards.petals || 5),
      coins: MOCK_PROGRESS.coins + (rewards.coins || 50),
    },
    breakdown: {
      baseScore: score,
      timeBonus: 0,
    },
    isCompleted: true,
  };
}
