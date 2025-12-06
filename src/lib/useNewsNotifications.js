"use client";

import { useEffect, useState } from "react";

const NEWS_STORAGE_KEY = "peshi_artisans_read_news";

export function useNewsNotifications() {
  const [unreadCount, setUnreadCount] = useState(0);
  const [readNewsIds, setReadNewsIds] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(NEWS_STORAGE_KEY);
      if (stored) {
        try {
          return new Set(JSON.parse(stored));
        } catch (error) {
          console.error("Failed to load read news:", error);
        }
      }
    }
    return new Set();
  });

  const markAsRead = (newsId) => {
    const newReadIds = new Set(readNewsIds);
    newReadIds.add(newsId);
    setReadNewsIds(newReadIds);
    localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify([...newReadIds]));
  };

  const markAllAsRead = (newsIds) => {
    const newReadIds = new Set([...readNewsIds, ...newsIds]);
    setReadNewsIds(newReadIds);
    localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify([...newReadIds]));
  };

  const isRead = (newsId) => {
    return readNewsIds.has(newsId);
  };

  const updateUnreadCount = (totalNewsItems) => {
    const unread = totalNewsItems.filter(
      (item) => !readNewsIds.has(item.id)
    ).length;
    setUnreadCount(unread);
  };

  return {
    unreadCount,
    markAsRead,
    markAllAsRead,
    isRead,
    updateUnreadCount,
  };
}
