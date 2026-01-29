export type Theme = "light" | "dark";

export interface IThemeStore {
  theme: Theme;
  toggleTheme: () => void;
}
