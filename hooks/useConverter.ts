import { Category, Unit } from "@/data/units";
import { convert, getFormula } from "@/utils/convert";
import { formatResult, parseInputValue } from "@/utils/format";
import {
  addFavorite,
  addHistory,
  generateId,
  isFavorite,
  removeFavorite,
} from "@/utils/storage";
import { useCallback, useEffect, useMemo, useState } from "react";

type UseConverterParams = {
  category: Category;
  initialFromId?: string;
  initialToId?: string;
};

export const useConverter = ({
  category,
  initialFromId,
  initialToId,
}: UseConverterParams) => {
  const [fromUnit, setFromUnit] = useState<Unit>(
    category.units.find((u) => u.id === initialFromId) ?? category.units[0],
  );
  const [toUnit, setToUnit] = useState<Unit>(
    category.units.find((u) => u.id === initialToId) ?? category.units[1],
  );
  const [input, setInput] = useState<string>("1");
  const [isFav, setIsFav] = useState<boolean>(false);

  useEffect(() => {
    setIsFav(isFavorite(category.id, fromUnit.id, toUnit.id));
  }, [category.id, fromUnit.id, toUnit.id]);

  const result = useMemo(() => {
    const val = parseInputValue(input);
    return convert(val, fromUnit, toUnit);
  }, [input, fromUnit, toUnit]);

  const formattedResult = useMemo(() => formatResult(result), [result]);

  const formula = useMemo(
    () => getFormula(fromUnit, toUnit),
    [fromUnit, toUnit],
  );

  const handleInput = useCallback((key: string) => {
    setInput((prev) => {
      if (key === "C") return "0";
      if (key === "⌫") {
        const next = prev.slice(0, -1);
        return next === "" || next === "-" ? "0" : next;
      }
      if (key === "±") {
        if (prev === "0") return "-";
        return prev.startsWith("-") ? prev.slice(1) : `-${prev}`;
      }
      if (key === ".") {
        if (prev.includes(".")) return prev;
        return `${prev}.`;
      }
      if (prev === "0" && key !== ".") return key;
      if (prev === "-0") return `-${key}`;
      if (prev.length >= 15) return prev;
      return `${prev}${key}`;
    });
  }, []);

  const swap = useCallback(() => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    const newVal = formatResult(result);
    setInput(newVal.replace(/,/g, ""));
  }, [fromUnit, toUnit, result]);

  const saveToHistory = useCallback(() => {
    if (input === "0" || input === "") return;
    addHistory({
      id: generateId(),
      categoryId: category.id,
      fromUnitId: fromUnit.id,
      toUnitId: toUnit.id,
      fromValue: input,
      toValue: formattedResult,
      fromLabel: `${input} ${fromUnit.symbol}`,
      toLabel: `${formattedResult} ${toUnit.symbol}`,
      timestamp: Date.now(),
    });
  }, [category.id, fromUnit, toUnit, input, formattedResult]);

  const toggleFavorite = useCallback(() => {
    const id = `${category.id}_${fromUnit.id}_${toUnit.id}`;
    if (isFav) {
      removeFavorite(id);
      setIsFav(false);
    } else {
      addFavorite({
        id,
        categoryId: category.id,
        fromUnitId: fromUnit.id,
        toUnitId: toUnit.id,
        fromLabel: fromUnit.name,
        toLabel: toUnit.name,
      });
      setIsFav(true);
    }
  }, [category.id, fromUnit, toUnit, isFav]);

  return {
    fromUnit,
    toUnit,
    setFromUnit,
    setToUnit,
    input,
    setInput,
    result,
    formattedResult,
    formula,
    handleInput,
    swap,
    saveToHistory,
    isFav,
    toggleFavorite,
  };
};
