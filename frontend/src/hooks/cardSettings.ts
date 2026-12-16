import type { CardFace, CardItemKey, CardSettings, CardTheme } from '../types/businessCard';

export interface UseCardSettingsResult {
  settings: CardSettings;
  face: CardFace;
  setFace: (face: CardFace) => void;
  setTheme: (theme: CardTheme) => void;
  toggleItem: (key: CardItemKey) => void; // その項目がある面に、プレビューも切り替える
}