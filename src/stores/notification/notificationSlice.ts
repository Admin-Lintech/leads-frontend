import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  fetchNotifications,
  fetchNotificationsPaginated,
  fetchUnreadCount,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  markAsReadBulk,
  type Notification,
} from "./notificationAction";

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
  loading: boolean;
  error: string | null;
  markingAsRead: boolean;
}

const initialState: NotificationState = {
  notifications: [],
  unreadCount: 0,
  currentPage: 1,
  lastPage: 1,
  perPage: 15,
  total: 0,
  loading: false,
  error: null,
  markingAsRead: false,
};

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetNotifications: (state) => {
      state.notifications = [];
      state.currentPage = 1;
      state.lastPage = 1;
      state.total = 0;
    },
    setLoadingMore: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Fetch Notifications
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        // Se for a primeira página, substitui as notificações, senão faz append
        state.notifications = action.payload.data;
        /* if (action.meta.arg.page === 1) {
        } else {
          state.notifications = [...state.notifications, ...action.payload.data];
        } */
        state.currentPage = action.payload.current_page;
        state.lastPage = action.payload.last_page;
        state.perPage = action.payload.per_page;
        state.total = action.payload.total;
        state.unreadCount = action.payload.unread_count;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Erro ao buscar notificações";
      });

    // Fetch Notifications Paginated
    builder.addCase(fetchNotificationsPaginated.fulfilled, (state, action) => {
      // Update unread count if present
      if (action.payload.unread_count !== undefined) {
        state.unreadCount = action.payload.unread_count;
      }
    });

    // Fetch Unread Count
    builder.addCase(
      fetchUnreadCount.fulfilled,
      (state, action: PayloadAction<{ unread_count: number }>) => {
        state.unreadCount = action.payload.unread_count;
      }
    );

    // Mark Notification as Read
    builder
      .addCase(markNotificationAsRead.pending, (state) => {
        state.markingAsRead = true;
      })
      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        state.markingAsRead = false;
        // Update the notification in the list
        const notificationId = action.meta.arg;
        const notification = state.notifications.find((n) => n.id === notificationId);
        if (notification && !notification.read_at) {
          notification.read_at = new Date().toISOString();
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
      })
      .addCase(markNotificationAsRead.rejected, (state, action) => {
        state.markingAsRead = false;
        state.error = action.error.message || "Erro ao marcar notificação como lida";
      });

    // Mark All Notifications as Read
    builder
      .addCase(markAllNotificationsAsRead.pending, (state) => {
        state.markingAsRead = true;
      })
      .addCase(markAllNotificationsAsRead.fulfilled, (state) => {
        state.markingAsRead = false;
        // Mark all notifications as read
        state.notifications.forEach((notification) => {
          if (!notification.read_at) {
            notification.read_at = new Date().toISOString();
          }
        });
        state.unreadCount = 0;
      })
      .addCase(markAllNotificationsAsRead.rejected, (state, action) => {
        state.markingAsRead = false;
        state.error = action.error.message || "Erro ao marcar todas as notificações como lidas";
      });

    // Mark As Read Bulk
    builder
      .addCase(markAsReadBulk.pending, (state) => {
        state.markingAsRead = true;
      })
      .addCase(markAsReadBulk.fulfilled, (state, action) => {
        state.markingAsRead = false;
        // Mark specific notifications as read
        const notificationIds = action.meta.arg;
        let markedCount = 0;
        state.notifications.forEach((notification) => {
          if (notificationIds.includes(notification.id) && !notification.read_at) {
            notification.read_at = new Date().toISOString();
            markedCount++;
          }
        });
        state.unreadCount = Math.max(0, state.unreadCount - markedCount);
      })
      .addCase(markAsReadBulk.rejected, (state, action) => {
        state.markingAsRead = false;
        state.error = action.error.message || "Erro ao marcar notificações como lidas";
      });
  },
});

export const { clearError, resetNotifications, setLoadingMore } = notificationSlice.actions;
export default notificationSlice.reducer;
