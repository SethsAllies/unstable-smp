import { useState, useEffect, useCallback, useRef } from 'react';
import { YouTubeVideo } from './useYouTubeStats';
import { useToast } from '@/hooks/use-toast';

export interface Notification {
  id: string;
  type: 'new_video' | 'live_stream';
  title: string;
  message: string;
  thumbnail?: string;
  channelName: string;
  videoId?: string;
  timestamp: Date;
  read: boolean;
}

interface UseNotificationsResult {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
}

const STORAGE_KEY = 'unstable-smp-seen-videos';
const NOTIFICATIONS_KEY = 'unstable-smp-notifications';

export function useNotifications(videos: YouTubeVideo[]): UseNotificationsResult {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [seenVideoIds, setSeenVideoIds] = useState<Set<string>>(new Set());
  const initializedRef = useRef(false);
  const { toast } = useToast();

  // Load seen videos and notifications from localStorage on mount
  useEffect(() => {
    try {
      const storedSeen = localStorage.getItem(STORAGE_KEY);
      if (storedSeen) {
        setSeenVideoIds(new Set(JSON.parse(storedSeen)));
      }

      const storedNotifications = localStorage.getItem(NOTIFICATIONS_KEY);
      if (storedNotifications) {
        const parsed = JSON.parse(storedNotifications);
        setNotifications(parsed.map((n: any) => ({
          ...n,
          timestamp: new Date(n.timestamp)
        })));
      }
    } catch (e) {
      console.error('Error loading notifications from storage:', e);
    }
    initializedRef.current = true;
  }, []);

  // Check for new videos and create notifications
  useEffect(() => {
    if (!initializedRef.current || videos.length === 0) return;

    const newNotifications: Notification[] = [];
    const updatedSeenIds = new Set(seenVideoIds);

    videos.forEach(video => {
      // Skip if we've already seen this video
      if (seenVideoIds.has(video.videoId)) return;

      // Check if video is recent (within last 24 hours)
      const videoDate = new Date(video.publishedAt);
      const now = new Date();
      const hoursDiff = (now.getTime() - videoDate.getTime()) / (1000 * 60 * 60);

      // Only notify for videos less than 24 hours old
      if (hoursDiff < 24) {
        const isLive = video.title.toLowerCase().includes('live') || 
                       video.title.toLowerCase().includes('stream') ||
                       video.title.toLowerCase().includes('streaming');

        const notification: Notification = {
          id: `notif-${video.videoId}`,
          type: isLive ? 'live_stream' : 'new_video',
          title: isLive ? '🔴 Creator is LIVE!' : '🎬 New Video!',
          message: video.title,
          thumbnail: video.thumbnail,
          channelName: video.channelName,
          videoId: video.videoId,
          timestamp: new Date(),
          read: false
        };

        newNotifications.push(notification);

        // Show toast notification
        toast({
          title: notification.title,
          description: `${video.channelName}: ${video.title.substring(0, 50)}${video.title.length > 50 ? '...' : ''}`,
        });
      }

      // Mark as seen regardless of age (for initial load)
      updatedSeenIds.add(video.videoId);
    });

    if (newNotifications.length > 0) {
      setNotifications(prev => {
        const updated = [...newNotifications, ...prev].slice(0, 50); // Keep max 50 notifications
        localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
        return updated;
      });
    }

    if (updatedSeenIds.size !== seenVideoIds.size) {
      setSeenVideoIds(updatedSeenIds);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...updatedSeenIds]));
    }
  }, [videos, seenVideoIds, toast]);

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, read: true } : n);
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => {
      const updated = prev.map(n => ({ ...n, read: true }));
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify([]));
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotifications
  };
}
