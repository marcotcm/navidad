import { useEffect, useState } from 'react';
import {
  claimGift,
  fetchClaimedGifts,
  fetchUser,
  loginUser,
  registerUser,
  saveOpenedDay,
} from '../services/api';
import { AppContext } from './AppContext';

const SESSION_KEY = 'calendario_active_user';

/**
 * Global application state provider for authentication, opened calendar days, and claimed gifts.
 */
export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [claimedGifts, setClaimedGifts] = useState([]);
  const [isInitializing, setIsInitializing] = useState(() =>
    Boolean(localStorage.getItem(SESSION_KEY)),
  );

  useEffect(() => {
    const savedUsername = localStorage.getItem(SESSION_KEY);
    if (!savedUsername) {
      return;
    }

    let cancelled = false;

    Promise.all([fetchUser(savedUsername), fetchClaimedGifts(savedUsername)])
      .then(([userData, claimedData]) => {
        if (!cancelled) {
          setUser(userData.user);
          setClaimedGifts(
            userData.user?.isAdmin ? [] : claimedData.reclamados || [],
          );
        }
      })
      .catch(() => {
        if (!cancelled) {
          localStorage.removeItem(SESSION_KEY);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsInitializing(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (username, password) => {
    const data = await loginUser(username, password);
    setUser(data.user);
    localStorage.setItem(SESSION_KEY, data.user.username);
    if (data.user.isAdmin) {
      setClaimedGifts([]);
    } else {
      const claimedData = await fetchClaimedGifts(data.user.username);
      setClaimedGifts(claimedData.reclamados || []);
    }
    return data.user;
  };

  const register = async (username, password) => {
    const data = await registerUser(username, password);
    setUser(data.user);
    setClaimedGifts([]);
    localStorage.setItem(SESSION_KEY, data.user.username);
    return data.user;
  };

  const logout = () => {
    setUser(null);
    setClaimedGifts([]);
    localStorage.removeItem(SESSION_KEY);
  };

  const markDayOpened = async (day) => {
    if (!user) return;

    // Admin actions are kept only in memory for the current session without saving to JSON.
    if (user.isAdmin) {
      setUser((prev) => {
        if (!prev) return prev;
        const nextDays = prev.openedDays.includes(day)
          ? prev.openedDays
          : [...prev.openedDays, day].sort((a, b) => a - b);
        return { ...prev, openedDays: nextDays };
      });
      return;
    }

    const data = await saveOpenedDay(user.username, day);
    setUser((prev) => (prev ? { ...prev, openedDays: data.openedDays } : prev));
    return data.openedDays;
  };

  const claimDayGift = async (regalo) => {
    if (!user || !regalo?.reclamable) return;

    const payload = {
      username: user.username,
      dia: regalo.dia,
      titulo: regalo.data?.titulo || `Regalo del día ${regalo.dia}`,
      tipo: regalo.tipo,
      descripcion: regalo.descripcion || '',
    };

    const data = await claimGift(payload);

    if (user.isAdmin) {
      setClaimedGifts((prev) => {
        if (prev.some((item) => item.dia === regalo.dia)) return prev;
        return [...prev, data.claimedItem].sort((a, b) => a.dia - b.dia);
      });
      return;
    }

    setClaimedGifts(data.reclamados || []);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        claimedGifts,
        isInitializing,
        login,
        register,
        logout,
        markDayOpened,
        claimDayGift,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
