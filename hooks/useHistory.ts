import { groupByDate } from "@/utils/format";
import {
  clearHistory as clearAll,
  getHistory,
  HistoryEntry,
  removeHistory,
} from "@/utils/storage";
import { useCallback, useState } from "react";

export const useHistory = () => {
  const [history, setHistory] = useState<HistoryEntry[]>(getHistory);

  const refresh = useCallback(() => {
    setHistory(getHistory());
  }, []);

  const remove = useCallback((id: string) => {
    removeHistory(id);
    setHistory((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    clearAll();
    setHistory([]);
  }, []);

  const grouped = groupByDate(history);

  const recent = history.slice(0, 5);

  return {
    history,
    grouped,
    recent,
    refresh,
    remove,
    clearHistory,
  };
};
