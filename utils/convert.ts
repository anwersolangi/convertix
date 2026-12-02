import { Unit } from "@/data/units";

export const convert = (
  value: number,
  fromUnit: Unit,
  toUnit: Unit,
): number => {
  if (isNaN(value)) return 0;
  if (value === 0) return 0;

  const toBaseValue =
    typeof fromUnit.toBase === "function"
      ? fromUnit.toBase(value)
      : value * fromUnit.toBase;

  if (toUnit.fromBase) {
    return toUnit.fromBase(toBaseValue);
  }

  if (typeof toUnit.toBase === "function") {
    return 0;
  }

  return toBaseValue / toUnit.toBase;
};

export const convertCurrency = (
  amount: number,
  fromCode: string,
  toCode: string,
  rates: Record<string, number>,
): number => {
  if (isNaN(amount) || amount === 0) return 0;
  const fromRate = rates[fromCode];
  const toRate = rates[toCode];
  if (!fromRate || !toRate) return 0;
  return amount * (toRate / fromRate);
};

export const getFormula = (fromUnit: Unit, toUnit: Unit): string => {
  const fromIsLinear = typeof fromUnit.toBase === "number";
  const toIsLinear = typeof toUnit.toBase === "number";

  if (fromIsLinear && toIsLinear) {
    const factor = (fromUnit.toBase as number) / (toUnit.toBase as number);
    return `1 ${fromUnit.symbol} = ${formatForFormula(factor)} ${toUnit.symbol}`;
  }

  const result = convert(1, fromUnit, toUnit);
  return `1 ${fromUnit.symbol} = ${formatForFormula(result)} ${toUnit.symbol}`;
};

export const getCurrencyFormula = (
  fromCode: string,
  toCode: string,
  rates: Record<string, number>,
): string => {
  const rate = convertCurrency(1, fromCode, toCode, rates);
  return `1 ${fromCode} = ${formatForFormula(rate)} ${toCode}`;
};

const formatForFormula = (value: number): string => {
  if (value === 0) return "0";
  if (Math.abs(value) >= 1e15 || (Math.abs(value) < 1e-6 && value !== 0)) {
    return value.toExponential(4);
  }
  const formatted = Number(value.toPrecision(8));
  return formatted.toLocaleString("en-US", { maximumSignificantDigits: 8 });
};
