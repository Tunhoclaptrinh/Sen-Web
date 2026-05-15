export default {
  getDailyCheckinStatus: async () => ({ hasCheckedIn: true, streakDays: 0 }),
  checkIn: async () => ({}),
  getRewards: async () => [],
  claimReward: async () => ({}),
  getAvailableVouchers: async () => [],
  getMyVouchers: async () => [],
  getExchangeHistory: async () => [],
  exchangeResource: async (_payload?: any) => ({ success: true }),
  redeemVoucher: async (_voucherId?: number | string) => ({ success: true }),
};
