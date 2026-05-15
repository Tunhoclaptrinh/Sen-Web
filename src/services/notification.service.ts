export const notificationService = {
  getNotifications: async (..._args: any[]) => ({ success: true, data: { items: [], total: 0, unreadCount: 0 }, items: [], total: 0, unreadCount: 0 }),
  markAsRead: async (..._args: any[]) => ({ success: true, data: {} }),
  markAllAsRead: async (..._args: any[]) => ({ success: true, data: {} }),
  deleteNotification: async (..._args: any[]) => ({ success: true, data: {} }),
  deleteAllNotifications: async (..._args: any[]) => ({ success: true, data: {} }),
};

export default notificationService;
