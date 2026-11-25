import tokens from "./tokens.json";
import contrast from "./contrast-report.json";

export { tokens, contrast };
export * from "./guilloche";

export type CategoryKey = keyof typeof tokens.category;
export const categoryKeys = Object.keys(tokens.category) as CategoryKey[];
