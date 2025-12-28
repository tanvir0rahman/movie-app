import React, { useCallback, useContext, useState, useEffect } from "react";
import { getWatchlist, saveWatchlist } from "@/utils/helper";
import { IWatchlistItem } from "@/types";

interface WatchlistContextType {
  items: IWatchlistItem[];
  addToWatchlist: (item: Omit<IWatchlistItem, "added_at">) => void;
  removeFromWatchlist: (id: number) => void;
  isInWatchlist: (id: number) => boolean;
  clearWatchlist: () => void;
}

const WatchlistContext = React.createContext<WatchlistContextType>({
  items: [],
  addToWatchlist: () => {},
  removeFromWatchlist: () => {},
  isInWatchlist: () => false,
  clearWatchlist: () => {},
});

interface Props {
  children: React.ReactNode;
}

const WatchlistProvider = ({ children }: Props) => {
  const [items, setItems] = useState<IWatchlistItem[]>(() => getWatchlist());

  // Sync to localStorage whenever items change
  useEffect(() => {
    saveWatchlist(items);
  }, [items]);

  const addToWatchlist = useCallback(
    (item: Omit<IWatchlistItem, "added_at">) => {
      setItems((prev) => {
        // Don't add if already exists
        if (prev.some((i) => i.id === item.id && i.category === item.category)) {
          return prev;
        }
        return [...prev, { ...item, added_at: Date.now() }];
      });
    },
    []
  );

  const removeFromWatchlist = useCallback((id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const isInWatchlist = useCallback(
    (id: number) => {
      return items.some((item) => item.id === id);
    },
    [items]
  );

  const clearWatchlist = useCallback(() => {
    setItems([]);
  }, []);

  return (
    <WatchlistContext.Provider
      value={{
        items,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        clearWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export default WatchlistProvider;

export const useWatchlist = () => {
  return useContext(WatchlistContext);
};

