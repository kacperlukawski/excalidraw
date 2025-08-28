import oc from "open-color";

import type { Merge } from "./utility-types";

export const COLOR_OUTLINE_CONTRAST_THRESHOLD = 240;

// FIXME can't put to utils.ts rn because of circular dependency
const pick = <R extends Record<string, any>, K extends readonly (keyof R)[]>(
  source: R,
  keys: K,
) => {
  return keys.reduce((acc, key: K[number]) => {
    if (key in source) {
      acc[key] = source[key];
    }
    return acc;
  }, {} as Pick<R, K[number]>) as Pick<R, K[number]>;
};

export type ColorPickerColor =
  | Exclude<keyof oc, "indigo" | "lime">
  | "transparent"
  | "bronze"
  | "customprimary"
  | "customneutrallight"
  | "customneutraldark"
  | "custompurple"
  | "customblue"
  | "customteal"
  | "customsuccess"
  | "customwarning"
  | "customerror";
export type ColorTuple = readonly [string, string, string, string, string];
export type ColorPalette = Merge<
  Record<ColorPickerColor, ColorTuple>,
  { black: "#1e1e1e"; white: "#ffffff"; transparent: "transparent" }
>;

// used general type instead of specific type (ColorPalette) to support custom colors
export type ColorPaletteCustom = { [key: string]: ColorTuple | string };
export type ColorShadesIndexes = [number, number, number, number, number];

export const MAX_CUSTOM_COLORS_USED_IN_CANVAS = 5;
export const COLORS_PER_ROW = 5;

export const DEFAULT_CHART_COLOR_INDEX = 4;

export const DEFAULT_ELEMENT_STROKE_COLOR_INDEX = 4;
export const DEFAULT_ELEMENT_BACKGROUND_COLOR_INDEX = 0;
export const ELEMENTS_PALETTE_SHADE_INDEXES = [0, 2, 4, 6, 8] as const;
export const CANVAS_PALETTE_SHADE_INDEXES = [0, 1, 2, 3, 4] as const;

export const getSpecificColorShades = (
  color: Exclude<
    ColorPickerColor,
    "transparent" | "white" | "black" | "bronze" | "customprimary" | "customneutrallight" | "customneutraldark" | "custompurple" | "customblue" | "customteal" | "customsuccess" | "customwarning" | "customerror"
  >,
  indexArr: Readonly<ColorShadesIndexes>,
) => {
  return indexArr.map((index) => oc[color][index]) as any as ColorTuple;
};

export const COLOR_PALETTE = {
  transparent: "transparent",
  black: "#1e1e1e",
  white: "#ffffff",
  // open-colors
  gray: getSpecificColorShades("gray", ELEMENTS_PALETTE_SHADE_INDEXES),
  red: getSpecificColorShades("red", ELEMENTS_PALETTE_SHADE_INDEXES),
  pink: getSpecificColorShades("pink", ELEMENTS_PALETTE_SHADE_INDEXES),
  grape: getSpecificColorShades("grape", ELEMENTS_PALETTE_SHADE_INDEXES),
  violet: getSpecificColorShades("violet", ELEMENTS_PALETTE_SHADE_INDEXES),
  blue: getSpecificColorShades("blue", ELEMENTS_PALETTE_SHADE_INDEXES),
  cyan: getSpecificColorShades("cyan", ELEMENTS_PALETTE_SHADE_INDEXES),
  teal: getSpecificColorShades("teal", ELEMENTS_PALETTE_SHADE_INDEXES),
  green: getSpecificColorShades("green", ELEMENTS_PALETTE_SHADE_INDEXES),
  yellow: getSpecificColorShades("yellow", ELEMENTS_PALETTE_SHADE_INDEXES),
  orange: getSpecificColorShades("orange", ELEMENTS_PALETTE_SHADE_INDEXES),
  // radix bronze shades 3,5,7,9,11
  bronze: ["#f8f1ee", "#eaddd7", "#d2bab0", "#a18072", "#846358"],
  // custom colors
  customprimary: ["#FFC2D6", "#F5587F", "#DC244C", "#A31030", "#660223"],
  customneutrallight: ["#F2F6FF", "#DCE4FA", "#AEBDE5", "#8B9CCC", "#6A80BD"],
  customneutraldark: ["#5069AD", "#39508F", "#1F3266", "#102252", "#06153D"],
  custompurple: ["#E6D9FF", "#C7A9FF", "#724CEF", "#5A3BC4", "#3A2680"],
  customblue: ["#E6F4FF", "#B3DDFF", "#148BF4", "#1166C2", "#0D4B8F"],
  customteal: ["#E0F2F2", "#99CCCC", "#009999", "#007A7A", "#004D4D"],
  customsuccess: ["#DBFDEC", "#82F3BA", "#12B765", "#11844B", "#125535"],
  customwarning: ["#FFF1C6", "#FFCB4A", "#F9930B", "#B74906", "#7A2F0D"],
  customerror: ["#FEE2E2", "#FDA4A4", "#F03030", "#BB1A1A", "#801C1C"],
} as ColorPalette;

const COMMON_ELEMENT_SHADES = pick(COLOR_PALETTE, [
  "custompurple",
  "customblue",
  "customteal",
  "cyan",
  "blue",
  "violet",
  "grape",
  "pink",
  "green",
  "teal",
  "yellow",
  "orange",
  "red",
]);

// -----------------------------------------------------------------------------
// quick picks defaults
// -----------------------------------------------------------------------------

// ORDER matters for positioning in quick picker
export const DEFAULT_ELEMENT_STROKE_PICKS = [
  COLOR_PALETTE.transparent,
  COLOR_PALETTE.customneutraldark[2],
  COLOR_PALETTE.customprimary[2],
  COLOR_PALETTE.customsuccess[4],
  COLOR_PALETTE.customwarning[2],
] as ColorTuple;

// ORDER matters for positioning in quick picker
export const DEFAULT_ELEMENT_BACKGROUND_PICKS = [
  COLOR_PALETTE.transparent,
  COLOR_PALETTE.customneutrallight[DEFAULT_ELEMENT_BACKGROUND_COLOR_INDEX],
  COLOR_PALETTE.customprimary[DEFAULT_ELEMENT_BACKGROUND_COLOR_INDEX],
  COLOR_PALETTE.customsuccess[DEFAULT_ELEMENT_BACKGROUND_COLOR_INDEX],
  COLOR_PALETTE.customwarning[DEFAULT_ELEMENT_BACKGROUND_COLOR_INDEX],
] as ColorTuple;

// ORDER matters for positioning in quick picker
export const DEFAULT_CANVAS_BACKGROUND_PICKS = [
  COLOR_PALETTE.white,
  // radix slate2
  "#f8f9fa",
  // radix blue2
  "#f5faff",
  // radix yellow2
  "#fffce8",
  // radix bronze2
  "#fdf8f6",
] as ColorTuple;

// -----------------------------------------------------------------------------
// palette defaults
// -----------------------------------------------------------------------------

export const DEFAULT_ELEMENT_STROKE_COLOR_PALETTE = {
  // 1st row - including custom colors
  customneutraldark: COLOR_PALETTE.customneutraldark,
  customprimary: COLOR_PALETTE.customprimary,
  customsuccess: COLOR_PALETTE.customsuccess,
  customwarning: COLOR_PALETTE.customwarning,
  customerror: COLOR_PALETTE.customerror,
  // rest
  customneutrallight: COLOR_PALETTE.customneutrallight,
  ...COMMON_ELEMENT_SHADES,
} as const;

// ORDER matters for positioning in pallete (5x3 grid)s
export const DEFAULT_ELEMENT_BACKGROUND_COLOR_PALETTE = {
  // 1st row - including custom colors
  customneutrallight: COLOR_PALETTE.customneutrallight,
  customprimary: COLOR_PALETTE.customprimary,
  customsuccess: COLOR_PALETTE.customsuccess,
  customwarning: COLOR_PALETTE.customwarning,
  customerror: COLOR_PALETTE.customerror,
  // rest
  customneutraldark: COLOR_PALETTE.customneutraldark,
  ...COMMON_ELEMENT_SHADES,
} as const;

// -----------------------------------------------------------------------------
// helpers
// -----------------------------------------------------------------------------

// !!!MUST BE WITHOUT GRAY, TRANSPARENT AND BLACK!!!
export const getAllColorsSpecificShade = (index: 0 | 1 | 2 | 3 | 4) =>
  [
    // 1st row - custom colors
    COLOR_PALETTE.customprimary[index],
    COLOR_PALETTE.customneutrallight[index],
    COLOR_PALETTE.customneutraldark[index],
    COLOR_PALETTE.custompurple[index],
    COLOR_PALETTE.customblue[index],

    // 2nd row - custom colors continued
    COLOR_PALETTE.customteal[index],
    COLOR_PALETTE.customsuccess[index],
    COLOR_PALETTE.customwarning[index],
    COLOR_PALETTE.customerror[index],
    COLOR_PALETTE.cyan[index],

    // 3rd row - original colors
    COLOR_PALETTE.blue[index],
    COLOR_PALETTE.violet[index],
    COLOR_PALETTE.grape[index],
    COLOR_PALETTE.pink[index],
    COLOR_PALETTE.green[index],

    // 4th row - original colors continued
    COLOR_PALETTE.teal[index],
    COLOR_PALETTE.yellow[index],
    COLOR_PALETTE.orange[index],
    COLOR_PALETTE.red[index],
  ] as const;

export const rgbToHex = (r: number, g: number, b: number) =>
  `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;

// -----------------------------------------------------------------------------
