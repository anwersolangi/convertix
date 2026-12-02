export type Unit = {
  id: string;
  name: string;
  symbol: string;
  toBase: number | ((value: number) => number);
  fromBase?: (value: number) => number;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
  units: Unit[];
};

export const categories: Category[] = [
  {
    id: "currency",
    name: "Currency",
    icon: "currency",
    color: "#F4C430",
    units: [],
  },
  {
    id: "length",
    name: "Length",
    icon: "length",
    color: "#3498DB",
    units: [
      { id: "millimeter", name: "Millimeter", symbol: "mm", toBase: 0.001 },
      { id: "centimeter", name: "Centimeter", symbol: "cm", toBase: 0.01 },
      { id: "meter", name: "Meter", symbol: "m", toBase: 1 },
      { id: "kilometer", name: "Kilometer", symbol: "km", toBase: 1000 },
      { id: "inch", name: "Inch", symbol: "in", toBase: 0.0254 },
      { id: "foot", name: "Foot", symbol: "ft", toBase: 0.3048 },
      { id: "yard", name: "Yard", symbol: "yd", toBase: 0.9144 },
      { id: "mile", name: "Mile", symbol: "mi", toBase: 1609.344 },
      {
        id: "nautical_mile",
        name: "Nautical Mile",
        symbol: "nmi",
        toBase: 1852,
      },
      { id: "light_year", name: "Light Year", symbol: "ly", toBase: 9.461e15 },
    ],
  },
  {
    id: "weight",
    name: "Weight",
    icon: "weight",
    color: "#2ECC71",
    units: [
      { id: "milligram", name: "Milligram", symbol: "mg", toBase: 0.000001 },
      { id: "gram", name: "Gram", symbol: "g", toBase: 0.001 },
      { id: "kilogram", name: "Kilogram", symbol: "kg", toBase: 1 },
      { id: "metric_ton", name: "Metric Ton", symbol: "t", toBase: 1000 },
      { id: "pound", name: "Pound", symbol: "lb", toBase: 0.45359237 },
      { id: "ounce", name: "Ounce", symbol: "oz", toBase: 0.028349523 },
      { id: "stone", name: "Stone", symbol: "st", toBase: 6.35029318 },
      { id: "carat", name: "Carat", symbol: "ct", toBase: 0.0002 },
    ],
  },
  {
    id: "temperature",
    name: "Temperature",
    icon: "temperature",
    color: "#E74C3C",
    units: [
      {
        id: "celsius",
        name: "Celsius",
        symbol: "°C",
        toBase: 1,
      },
      {
        id: "fahrenheit",
        name: "Fahrenheit",
        symbol: "°F",
        toBase: (f: number) => ((f - 32) * 5) / 9,
        fromBase: (c: number) => (c * 9) / 5 + 32,
      },
      {
        id: "kelvin",
        name: "Kelvin",
        symbol: "K",
        toBase: (k: number) => k - 273.15,
        fromBase: (c: number) => c + 273.15,
      },
      {
        id: "rankine",
        name: "Rankine",
        symbol: "°R",
        toBase: (r: number) => ((r - 491.67) * 5) / 9,
        fromBase: (c: number) => (c * 9) / 5 + 491.67,
      },
    ],
  },
  {
    id: "area",
    name: "Area",
    icon: "area",
    color: "#9B59B6",
    units: [
      {
        id: "sq_millimeter",
        name: "Square Millimeter",
        symbol: "mm²",
        toBase: 1e-6,
      },
      {
        id: "sq_centimeter",
        name: "Square Centimeter",
        symbol: "cm²",
        toBase: 1e-4,
      },
      { id: "sq_meter", name: "Square Meter", symbol: "m²", toBase: 1 },
      {
        id: "sq_kilometer",
        name: "Square Kilometer",
        symbol: "km²",
        toBase: 1e6,
      },
      { id: "sq_inch", name: "Square Inch", symbol: "in²", toBase: 0.00064516 },
      { id: "sq_foot", name: "Square Foot", symbol: "ft²", toBase: 0.09290304 },
      { id: "acre", name: "Acre", symbol: "ac", toBase: 4046.8564224 },
      { id: "hectare", name: "Hectare", symbol: "ha", toBase: 10000 },
    ],
  },
  {
    id: "volume",
    name: "Volume",
    icon: "volume",
    color: "#1ABC9C",
    units: [
      { id: "milliliter", name: "Milliliter", symbol: "ml", toBase: 0.000001 },
      { id: "liter", name: "Liter", symbol: "L", toBase: 0.001 },
      { id: "cubic_meter", name: "Cubic Meter", symbol: "m³", toBase: 1 },
      {
        id: "fluid_ounce",
        name: "Fluid Ounce (US)",
        symbol: "fl oz",
        toBase: 2.95735e-5,
      },
      { id: "cup", name: "Cup (US)", symbol: "cup", toBase: 2.36588e-4 },
      { id: "pint", name: "Pint (US)", symbol: "pt", toBase: 4.73176e-4 },
      { id: "quart", name: "Quart (US)", symbol: "qt", toBase: 9.46353e-4 },
      { id: "gallon", name: "Gallon (US)", symbol: "gal", toBase: 0.00378541 },
      { id: "teaspoon", name: "Teaspoon", symbol: "tsp", toBase: 4.92892e-6 },
      {
        id: "tablespoon",
        name: "Tablespoon",
        symbol: "tbsp",
        toBase: 1.47868e-5,
      },
    ],
  },
  {
    id: "speed",
    name: "Speed",
    icon: "speed",
    color: "#E67E22",
    units: [
      {
        id: "meter_per_second",
        name: "Meter/Second",
        symbol: "m/s",
        toBase: 1,
      },
      {
        id: "kilometer_per_hour",
        name: "Kilometer/Hour",
        symbol: "km/h",
        toBase: 0.277778,
      },
      {
        id: "mile_per_hour",
        name: "Mile/Hour",
        symbol: "mph",
        toBase: 0.44704,
      },
      { id: "knot", name: "Knot", symbol: "kn", toBase: 0.514444 },
      { id: "mach", name: "Mach", symbol: "Ma", toBase: 343 },
      {
        id: "foot_per_second",
        name: "Foot/Second",
        symbol: "ft/s",
        toBase: 0.3048,
      },
    ],
  },
  {
    id: "time",
    name: "Time",
    icon: "time",
    color: "#E91E63",
    units: [
      { id: "millisecond", name: "Millisecond", symbol: "ms", toBase: 0.001 },
      { id: "second", name: "Second", symbol: "s", toBase: 1 },
      { id: "minute", name: "Minute", symbol: "min", toBase: 60 },
      { id: "hour", name: "Hour", symbol: "hr", toBase: 3600 },
      { id: "day", name: "Day", symbol: "d", toBase: 86400 },
      { id: "week", name: "Week", symbol: "wk", toBase: 604800 },
      { id: "month", name: "Month", symbol: "mo", toBase: 2629746 },
      { id: "year", name: "Year", symbol: "yr", toBase: 31556952 },
    ],
  },
  {
    id: "data",
    name: "Data",
    icon: "data",
    color: "#3F51B5",
    units: [
      { id: "bit", name: "Bit", symbol: "b", toBase: 1 },
      { id: "byte", name: "Byte", symbol: "B", toBase: 8 },
      { id: "kilobyte", name: "Kilobyte", symbol: "KB", toBase: 8192 },
      { id: "megabyte", name: "Megabyte", symbol: "MB", toBase: 8388608 },
      { id: "gigabyte", name: "Gigabyte", symbol: "GB", toBase: 8589934592 },
      { id: "terabyte", name: "Terabyte", symbol: "TB", toBase: 8796093022208 },
      {
        id: "petabyte",
        name: "Petabyte",
        symbol: "PB",
        toBase: 9007199254740992,
      },
    ],
  },
  {
    id: "pressure",
    name: "Pressure",
    icon: "pressure",
    color: "#009688",
    units: [
      { id: "pascal", name: "Pascal", symbol: "Pa", toBase: 1 },
      { id: "kilopascal", name: "Kilopascal", symbol: "kPa", toBase: 1000 },
      { id: "bar", name: "Bar", symbol: "bar", toBase: 100000 },
      { id: "psi", name: "PSI", symbol: "psi", toBase: 6894.757 },
      { id: "atmosphere", name: "Atmosphere", symbol: "atm", toBase: 101325 },
      { id: "mmhg", name: "mmHg", symbol: "mmHg", toBase: 133.322 },
      { id: "torr", name: "Torr", symbol: "Torr", toBase: 133.322 },
    ],
  },
  {
    id: "energy",
    name: "Energy",
    icon: "energy",
    color: "#FF9800",
    units: [
      { id: "joule", name: "Joule", symbol: "J", toBase: 1 },
      { id: "kilojoule", name: "Kilojoule", symbol: "kJ", toBase: 1000 },
      { id: "calorie", name: "Calorie", symbol: "cal", toBase: 4.184 },
      { id: "kilocalorie", name: "Kilocalorie", symbol: "kcal", toBase: 4184 },
      { id: "watt_hour", name: "Watt Hour", symbol: "Wh", toBase: 3600 },
      {
        id: "kilowatt_hour",
        name: "Kilowatt Hour",
        symbol: "kWh",
        toBase: 3600000,
      },
      { id: "btu", name: "BTU", symbol: "BTU", toBase: 1055.06 },
      {
        id: "electronvolt",
        name: "Electron Volt",
        symbol: "eV",
        toBase: 1.602176634e-19,
      },
    ],
  },
  {
    id: "angle",
    name: "Angle",
    icon: "angle",
    color: "#CDDC39",
    units: [
      { id: "degree", name: "Degree", symbol: "°", toBase: 1 },
      { id: "radian", name: "Radian", symbol: "rad", toBase: 57.29577951 },
      { id: "gradian", name: "Gradian", symbol: "gon", toBase: 0.9 },
      { id: "arcminute", name: "Arcminute", symbol: "′", toBase: 1 / 60 },
      { id: "arcsecond", name: "Arcsecond", symbol: "″", toBase: 1 / 3600 },
    ],
  },
  {
    id: "frequency",
    name: "Frequency",
    icon: "frequency",
    color: "#673AB7",
    units: [
      { id: "hertz", name: "Hertz", symbol: "Hz", toBase: 1 },
      { id: "kilohertz", name: "Kilohertz", symbol: "kHz", toBase: 1000 },
      { id: "megahertz", name: "Megahertz", symbol: "MHz", toBase: 1e6 },
      { id: "gigahertz", name: "Gigahertz", symbol: "GHz", toBase: 1e9 },
      { id: "rpm", name: "RPM", symbol: "rpm", toBase: 1 / 60 },
    ],
  },
  {
    id: "fuel",
    name: "Fuel Economy",
    icon: "fuel",
    color: "#795548",
    units: [
      {
        id: "mpg_us",
        name: "MPG (US)",
        symbol: "mpg",
        toBase: (mpg: number) => (mpg === 0 ? 0 : 235.215 / mpg),
        fromBase: (lper100: number) => (lper100 === 0 ? 0 : 235.215 / lper100),
      },
      {
        id: "mpg_uk",
        name: "MPG (UK)",
        symbol: "mpg(UK)",
        toBase: (mpg: number) => (mpg === 0 ? 0 : 282.481 / mpg),
        fromBase: (lper100: number) => (lper100 === 0 ? 0 : 282.481 / lper100),
      },
      {
        id: "l_per_100km",
        name: "L/100km",
        symbol: "L/100km",
        toBase: 1,
      },
      {
        id: "km_per_l",
        name: "km/L",
        symbol: "km/L",
        toBase: (kpl: number) => (kpl === 0 ? 0 : 100 / kpl),
        fromBase: (lper100: number) => (lper100 === 0 ? 0 : 100 / lper100),
      },
    ],
  },
  {
    id: "cooking",
    name: "Cooking",
    icon: "cooking",
    color: "#F06292",
    units: [
      { id: "cooking_tsp", name: "Teaspoon", symbol: "tsp", toBase: 4.92892 },
      {
        id: "cooking_tbsp",
        name: "Tablespoon",
        symbol: "tbsp",
        toBase: 14.7868,
      },
      { id: "cooking_cup", name: "Cup (US)", symbol: "cup", toBase: 236.588 },
      { id: "cooking_ml", name: "Milliliter", symbol: "ml", toBase: 1 },
      {
        id: "cooking_fl_oz",
        name: "Fluid Ounce",
        symbol: "fl oz",
        toBase: 29.5735,
      },
      {
        id: "cooking_pint_us",
        name: "Pint (US)",
        symbol: "pt",
        toBase: 473.176,
      },
      {
        id: "cooking_pint_uk",
        name: "Pint (UK)",
        symbol: "pt(UK)",
        toBase: 568.261,
      },
    ],
  },
];

export const getCategoryById = (id: string): Category | undefined =>
  categories.find((c) => c.id === id);

export const getUnitById = (
  categoryId: string,
  unitId: string,
): Unit | undefined =>
  getCategoryById(categoryId)?.units.find((u) => u.id === unitId);
