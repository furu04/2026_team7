import type { CardFace, CardItemKey } from '../../types/businessCard';
export const CARD_ITEMS: readonly { key: CardItemKey; label: string; face: CardFace }[] = [
  { key: 'title', label: '称号', face: 'front' },
  { key: 'level', label: 'LV', face: 'front' },
  { key: 'history', label: 'エンジニア歴', face: 'front' },
  { key: 'languages', label: '得意言語', face: 'front' },
  { key: 'links', label: 'SNS・Webサイト', face: 'back' },
  { key: 'org', label: '所属・地域', face: 'back' },
];