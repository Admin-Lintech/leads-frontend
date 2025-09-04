import apiClient from "@/api/api";
import type { PaginationFetchProps, PaginationFetchResponse } from "@/hooks/usePagination";
import { createAsyncThunk } from "@reduxjs/toolkit";

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  link?: string;
  read_at: string | null;
  created_at: string;
  data: {
    type: string;
    title: string;
    message: string;
    link?: string;
    job_post_id?: number;
    job_title?: string;
    budget?: number;
    freelancer_id?: number;
    freelancer_name?: string;
    complaint_id?: number;
    status?: string;
  };
}

export interface NotificationResponse {
  data: Notification[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  unread_count: number;
}

export interface NotificationPaginationResponse extends PaginationFetchResponse {
  unread_count?: number;
  current_page: number;
  last_page: number;
  per_page: number;
}

export const fetchNotifications = createAsyncThunk(
  "notifications/fetch",
  async (params: PaginationFetchProps & { read_status?: 'all' | 'read' | 'unread' }) => {
    const response = await apiClient.get("/notifications", { params });
    return response.data;
  }
);

export const fetchNotificationsPaginated = createAsyncThunk(
  "notifications/fetchPaginated", 
  async (filters: PaginationFetchProps & { read_status?: 'all' | 'read' | 'unread' }) => {
    try {
      const params = {
        page: filters.page,
        limit: filters.limit,
        read_status: filters.read_status || 'all',
        ...filters.filters,
      };

      const response = await apiClient.get("/notifications", { params });
      const data = response.data as NotificationResponse;

      return {
        data: data.data,
        total: data.total,
        unread_count: data.unread_count,
      } as PaginationFetchResponse & { unread_count?: number };
    } catch (error) {
      console.error("Erro ao buscar notificações:", error);
      return {
        data: [],
        total: 0,
        unread_count: 0,
      } as PaginationFetchResponse & { unread_count?: number };
    }
  }
);

export const fetchUnreadCount = createAsyncThunk(
  "notifications/fetchUnreadCount",
  async () => {
    const response = await apiClient.get("/notifications/unread-count");
    return response.data;
  }
);

export const markNotificationAsRead = createAsyncThunk(
  "notifications/markAsRead",
  async (notificationId: string) => {
    const response = await apiClient.post(`/notifications/${notificationId}/mark-read`);
    return response.data;
  }
);

export const markAllNotificationsAsRead = createAsyncThunk(
  "notifications/markAllAsRead",
  async () => {
    const response = await apiClient.post("/notifications/mark-all-read");
    return response.data;
  }
);

export const markAsReadBulk = createAsyncThunk(
  "notifications/markAsReadBulk",
  async (notificationIds: string[]) => {
    const response = await apiClient.post("/notifications/mark-read-bulk", { notifications_ids: notificationIds });
    return response.data;
  }
);
