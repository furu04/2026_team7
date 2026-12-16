import type { CardResponse } from '../types/card';
import type { BusinessCardData, CardVisibility } from '../types/businessCard';

// 名刺に載せる得意言語の数
const MAX_LANGUAGES = 3;

// 「https://example.com/」→「example.com」のように、表示用に URL を短くする
const toDisplayUrl = (url: string): string =>
  url
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');

// API のレスポンス（CardResponse）を、名刺に載せる形（BusinessCardData）に変換する
export const toBusinessCardData = (
  res: CardResponse,
  qrImageUrl: string | null,
  origin: string,
): BusinessCardData => {
  const { user_info: user, card_info: card } = res;

  // 文字数の多い順に並べて、上位だけを名前で取り出す
  const languages = [...(card?.languages ?? [])]
    .sort((a, b) => b.char_count - a.char_count)
    .slice(0, MAX_LANGUAGES)
    .map((lang) => lang.name);

  // Webサイト → SNS の順に並べ、空のものと重複を除く
  const links = [user.website, ...user.social_accounts.map((s) => s.url)]
    .filter((url): url is string => !!url && url.trim() !== '')
    .map(toDisplayUrl)
    .filter((url, i, all) => url !== '' && all.indexOf(url) === i);

  return {
    displayName: user.display_name,
    userName: user.user_name,
    avatarUrl: user.avatar_url,
    joinedAt: user.github_joined_at,
    updatedAt: card?.last_updated_at ?? null,
    // バックエンドの QR（HandleGetQR）と同じ形の URL にする
    cardUrl: `${origin}/cards/${user.user_name}/`,
    qrImageUrl,
    title: card?.alias_title ?? null,
    level: card?.technical_level ?? null,
    languages,
    links,
    company: user.company,
    location: user.location,
  };
};

// 項目ごとに、載せるデータがあるかどうかを返す
// データがない項目は、設定画面でチェックできないようにする
export const getAvailability = (data: BusinessCardData): CardVisibility => ({
  title: data.title !== null,
  level: data.level !== null,
  history: data.joinedAt !== '',
  languages: data.languages.length > 0,
  links: data.links.length > 0,
  org: !!data.company || !!data.location,
});
