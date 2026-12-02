import i18n from "@/i18n";

export const formatResult = (value: number, precision: number = 8): string => {
  if (isNaN(value)) return "0";
  if (value === 0) return "0";

  if (Math.abs(value) >= 1e15 || (Math.abs(value) < 1e-10 && value !== 0)) {
    return value.toExponential(4);
  }

  const formatter = new Intl.NumberFormat("en-US", {
    maximumSignificantDigits: precision,
    useGrouping: true,
  });

  return formatter.format(value);
};

export const formatInputDisplay = (input: string): string => {
  if (!input || input === "0") return "0";
  const parts = input.split(".");
  const intPart = parseInt(parts[0], 10);

  const formatter = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
    useGrouping: true,
  });

  const formattedInt = isNaN(intPart) ? parts[0] : formatter.format(intPart);

  if (parts.length > 1) {
    return `${formattedInt}.${parts[1]}`;
  }
  return formattedInt;
};

export const parseInputValue = (input: string): number => {
  if (!input || input === "" || input === ".") return 0;
  const cleaned = input.replace(/,/g, "");
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
};

export const timeAgo = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMs / 3600000);
  const diffDay = Math.floor(diffMs / 86400000);

  if (diffMin < 1) return i18n.t("time.justNow", "Just now");
  if (diffMin < 60) return i18n.t("time.minsAgo", { m: diffMin, defaultValue: `${diffMin}m ago` });
  if (diffHr < 24) return i18n.t("time.hoursAgo", { h: diffHr, defaultValue: `${diffHr}h ago` });
  if (diffDay === 1) return i18n.t("time.yesterday", "Yesterday");
  if (diffDay < 7) return i18n.t("time.daysAgo", { d: diffDay, defaultValue: `${diffDay}d ago` });
  
  // Use appropriate locale string
  const locale = i18n.language === "es" ? "es-ES" : "en-US";
  return date.toLocaleDateString(locale, { month: "short", day: "numeric" });
};

export const groupByDate = <T extends { timestamp: number }>(
  items: T[],
): { title: string; data: T[] }[] => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 86400000);

  const groups: Record<string, T[]> = {
    [i18n.t("history.today", "Today")]: [],
    [i18n.t("history.yesterday", "Yesterday")]: [],
    [i18n.t("history.earlier", "Earlier")]: [],
  };

  items.forEach((item) => {
    const itemDate = new Date(item.timestamp);
    if (itemDate >= today) {
      groups[i18n.t("history.today", "Today")].push(item);
    } else if (itemDate >= yesterday) {
      groups[i18n.t("history.yesterday", "Yesterday")].push(item);
    } else {
      groups[i18n.t("history.earlier", "Earlier")].push(item);
    }
  });

  return Object.entries(groups)
    .filter(([_, data]) => data.length > 0)
    .map(([title, data]) => ({ title, data }));
};
