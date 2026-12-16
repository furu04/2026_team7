export type CardTheme = 'dark' | 'light';
export type CardFace = 'front' | 'back';
export type BusinessCardTab = 'card' | 'qr';

// 表示を切り替えられる項目
export type CardItemKey = 'title' | 'level' | 'history' | 'languages' | 'links' | 'org';
export type CardVisibility = Record<CardItemKey, boolean>;

export interface CardSettings {
  theme: CardTheme;
  visibility: CardVisibility;
}

// QR コードの取得状況。画像の URL は取得できたときだけ持つ
export type QrState =
  | { status: 'loading' }
  | { status: 'ready'; imageUrl: string }
  | { status: 'error' };

// 名刺に載せるデータ。API の形（CardResponse）から変換して作る
export interface BusinessCardData {
  displayName: string;
  userName: string;
  avatarUrl: string;
  joinedAt: string;            // ISO
  updatedAt: string | null;    // card_info がなければ null
  cardUrl: string;             // `${origin}/cards/${userName}/`
  qr: QrState;                 // 読み込み中・取得済み・失敗のどれか
  title: string | null;        // card_info がなければ null
  level: number | null;
  languages: string[];         // 文字数の多い順に上位3つ
  links: string[];             // website と social_accounts。「https://」を外した表示用の文字列
  company: string | null;
  location: string | null;
}