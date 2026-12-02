import { FavoriteEntry, getFavorites, removeFavorite } from "@/utils/storage";
import { useCallback, useState } from "react";

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteEntry[]>(getFavorites);

  const refresh = useCallback(() => {
    setFavorites(getFavorites());
  }, []);

  const remove = useCallback((id: string) => {
    removeFavorite(id);
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  }, []);

  return {
    favorites,
    refresh,
    remove,
  };
};
