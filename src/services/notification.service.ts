export const notificationService = {
  getNotifications: async (_page?: number, _limit?: number, _filter?: any) => ({ items: [], unreadCount: 0, total: 0 }),
  markAsRead: async (_id?: number | string) => ({}),
  markAllAsRead: async () => ({}),
  deleteNotification: async (_id?: number | string) => ({}),
  deleteAllNotifications: async () => ({}),
};
