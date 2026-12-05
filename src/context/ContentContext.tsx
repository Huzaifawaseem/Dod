import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteContent, DEFAULT_SITE_CONTENT } from '../data/defaultContent.ts';

export interface BookingEntry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  service: string;
  therapist?: string;
  date: string;
  time?: string;
  message?: string;
  status?: string;
  createdAt: string;
}

interface ContentContextType {
  content: SiteContent;
  isAdmin: boolean;
  login: (password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateContent: (newContent: SiteContent) => Promise<boolean>;
  uploadImage: (fileData: string, fileName: string) => Promise<string | null>;
  resetToDefault: () => Promise<boolean>;
  saveBooking: (booking: BookingEntry) => void;
  refreshBookings: () => Promise<BookingEntry[]>;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

const CONTENT_STORAGE_KEY = 'saba_site_content';
const AUTH_STORAGE_KEY = 'saba_admin_auth';
const BOOKINGS_STORAGE_KEY = 'saba_bookings';

async function fetchJsonIfApiAvailable(url: string, options?: RequestInit): Promise<any | null> {
  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return null;
    }
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } catch {
    return null;
  }
}

function compressImageDataUrl(dataUrl: string, maxDim = 1200, quality = 0.82): Promise<string> {
  return new Promise((resolve) => {
    if (!dataUrl.startsWith('data:image/') || dataUrl.startsWith('data:image/svg')) {
      resolve(dataUrl);
      return;
    }
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(() => {
    try {
      const saved = localStorage.getItem(CONTENT_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to read from localStorage', e);
    }
    return DEFAULT_SITE_CONTENT;
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
  });

  // Sync persisted content from Vercel API if available
  useEffect(() => {
    fetchJsonIfApiAvailable('/api/admin/content').then((res) => {
      if (res?.ok && res.data?.contact) {
        setContent(res.data);
        try {
          localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(res.data));
        } catch {
          // Ignore quota errors
        }
      }
    });
  }, []);

  const login = async (password: string): Promise<{ success: boolean; error?: string }> => {
    const apiRes = await fetchJsonIfApiAvailable('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

    if (apiRes) {
      if (apiRes.ok && apiRes.data?.success) {
        setIsAdmin(true);
        localStorage.setItem(AUTH_STORAGE_KEY, 'true');
        return { success: true };
      }
      return { success: false, error: apiRes.data?.error || 'Incorrect password.' };
    }

    // Pure Vite static / client-side authentication
    if (password === 'huzaifa123') {
      setIsAdmin(true);
      localStorage.setItem(AUTH_STORAGE_KEY, 'true');
      return { success: true };
    }
    return { success: false, error: 'Incorrect admin password. (Password is huzaifa123)' };
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const updateContent = async (newContent: SiteContent): Promise<boolean> => {
    setContent(newContent);
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(newContent));
    } catch (err) {
      console.error('Failed to persist content to localStorage:', err);
    }

    await fetchJsonIfApiAvailable('/api/admin/content', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer huzaifa-admin-token',
      },
      body: JSON.stringify(newContent),
    });

    return true;
  };

  const uploadImage = async (fileData: string, fileName: string): Promise<string | null> => {
    const compressed = await compressImageDataUrl(fileData);

    const apiRes = await fetchJsonIfApiAvailable('/api/admin/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer huzaifa-admin-token',
      },
      body: JSON.stringify({ fileData: compressed, fileName }),
    });

    if (apiRes?.ok && apiRes.data?.success && apiRes.data?.url) {
      return apiRes.data.url;
    }

    return compressed;
  };

  const resetToDefault = async (): Promise<boolean> => {
    setContent(DEFAULT_SITE_CONTENT);
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(DEFAULT_SITE_CONTENT));
    } catch {
      // Ignore
    }
    await fetchJsonIfApiAvailable('/api/admin/reset', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer huzaifa-admin-token' },
    });
    return true;
  };

  const saveBooking = (booking: BookingEntry) => {
    try {
      const existingRaw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      const existing: BookingEntry[] = existingRaw ? JSON.parse(existingRaw) : [];
      const updated = [booking, ...existing.filter((b) => b.id !== booking.id)];
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save booking locally:', e);
    }
  };

  const refreshBookings = async (): Promise<BookingEntry[]> => {
    let localBookings: BookingEntry[] = [];
    try {
      const existingRaw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (existingRaw) localBookings = JSON.parse(existingRaw);
    } catch {
      localBookings = [];
    }

    const apiRes = await fetchJsonIfApiAvailable('/api/admin/bookings', {
      headers: { 'Authorization': 'Bearer huzaifa-admin-token' },
    });

    if (apiRes?.ok && Array.isArray(apiRes.data?.bookings)) {
      const serverList: BookingEntry[] = apiRes.data.bookings;
      const seen = new Set(serverList.map((b) => b.id));
      return [...serverList, ...localBookings.filter((b) => !seen.has(b.id))];
    }

    return localBookings;
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        isAdmin,
        login,
        logout,
        updateContent,
        uploadImage,
        resetToDefault,
        saveBooking,
        refreshBookings,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
