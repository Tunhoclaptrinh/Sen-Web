const welfareService = {
  getDailyCheckinStatus: async (..._args: any[]) => ({ hasCheckedIn: false, streakDays: 0 }),
  checkIn: async (..._args: any[]) => ({}),
  getRewards: async (..._args: any[]) => ([]),
  claimReward: async (..._args: any[]) => ({}),
  getAvailableVouchers: async (..._args: any[]) => ([]),
  getMyVouchers: async (..._args: any[]) => ([]),
  getExchangeHistory: async (..._args: any[]) => ([]),
  exchangeResource: async (..._args: any[]) => ({}),
  redeemVoucher: async (..._args: any[]) => ({}),
};

export default welfareService;
