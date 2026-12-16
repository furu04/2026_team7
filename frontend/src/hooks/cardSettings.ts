import { useCallback, useState } from 'react';
import type { CardFace, CardItemKey, CardSettings, CardTheme } from '../types/businessCard';
import { CARD_ITEMS } from '../components/BusinessCard/cardItems';

export interface UseCardSettingsResult {
  settings: CardSettings;
  face: CardFace;
  setFace: (face: CardFace) => void;
  setTheme: (theme: CardTheme) => void;
  toggleItem: (key: CardItemKey) => void; // その項目がある面に、プレビューも切り替える
}

// 最初はダークテーマで、すべての項目を表示する
export const DEFAULT_CARD_SETTINGS: CardSettings = {
  theme: 'dark',
  visibility: {
    title: true,
    level: true,
    history: true,
    languages: true,
    links: true,
    org: true,
  },
};

export const useCardSettings = (
  initial?: Partial<CardSettings>,
): UseCardSettingsResult => {
  // 渡された設定を初期値に重ねる（最初の 1 回だけ計算する）
  const [settings, setSettings] = useState<CardSettings>(() => ({
    theme: initial?.theme ?? DEFAULT_CARD_SETTINGS.theme,
    visibility: { ...DEFAULT_CARD_SETTINGS.visibility, ...initial?.visibility },
  }));
  const [face, setFace] = useState<CardFace>('front');

  const setTheme = useCallback((theme: CardTheme) => {
    setSettings((prev) => ({ ...prev, theme }));
  }, []);

  const toggleItem = useCallback((key: CardItemKey) => {
    setSettings((prev) => ({
      ...prev,
      visibility: { ...prev.visibility, [key]: !prev.visibility[key] },
    }));
    // 表面を見ているときに裏面の項目を切り替えても変化が見えないので、その面に切り替える
    const item = CARD_ITEMS.find((i) => i.key === key);
    if (item) setFace(item.face);
  }, []);

  return { settings, face, setFace, setTheme, toggleItem };
};
