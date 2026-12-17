import type { Ref } from 'react';
import dayjs from 'dayjs';
// LV と GXPass のロゴに使う英数字のフォント（太字・ラテン文字だけを読み込む）
import '@fontsource/rajdhani/latin-700.css';
import './CardFace.css';
import type { BusinessCardData, CardSettings } from '../../../types/businessCard';
import { getEngineerHistory } from '../../../utils/engineerHistory';
import { getLanguageColor } from '../../../utils/languageColor';

// 表面・裏面で共通の props
export interface CardFaceProps {
  data: BusinessCardData;
  settings: CardSettings;
  // PNG に書き出すときに、この名刺の要素を受け取るための ref
  ref?: Ref<HTMLDivElement>;
}

const CardFront = ({ data, settings, ref }: CardFaceProps) => {
  const { theme, visibility } = settings;

  // 表示する設定になっていて、しかもデータがある項目だけを出す
  const showHistory = visibility.history && data.joinedAt !== '';
  const showLevel = visibility.level && data.level !== null;
  const showTitle = visibility.title && data.title !== null;
  const showLanguages = visibility.languages && data.languages.length > 0;

  return (
    <div ref={ref} className={`bc-face bc-face--${theme}`}>
      <div className="bc-front-top">
        <img
          className="bc-avatar"
          src={data.avatarUrl}
          alt={`${data.displayName}のアバター`}
          // PNG に書き出すとき、別のドメイン（GitHub）の画像を使えるようにする
          crossOrigin="anonymous"
        />

        <div className="bc-identity">
          <span className="bc-label">エンジニア名</span>
          <span className="bc-name">{data.displayName}</span>
          <span className="bc-id bc-sub">ID : {data.userName}</span>
          {showHistory && (
            <span className="bc-history bc-sub">
              エンジニア歴 <strong>{getEngineerHistory(data.joinedAt)}年</strong>・
              {dayjs(data.joinedAt).format('YYYY.MM.DD')}〜
            </span>
          )}
        </div>

        {showLevel && (
          <div className="bc-level bc-box">
            <span className="bc-level-label bc-display">LV</span>
            <span className="bc-level-value bc-display">{data.level}</span>
          </div>
        )}
      </div>

      {showTitle && (
        <div className="bc-title bc-box">
          <span className="bc-label">称号</span>
          <span className="bc-title-value">{data.title}</span>
        </div>
      )}

      {showLanguages && (
        <div className="bc-languages">
          <span className="bc-label">得意言語</span>
          {data.languages.map((lang) => (
            <span key={lang} className="bc-chip">
              <span
                className="bc-chip-dot"
                style={{ backgroundColor: getLanguageColor(lang) }}
                aria-hidden="true"
              />
              {lang}
            </span>
          ))}
        </div>
      )}

      <div className="bc-footer">
        <span className="bc-updated bc-sub">
          {data.updatedAt && `スキル更新：${dayjs(data.updatedAt).format('YYYY.MM.DD')}`}
        </span>
        <span className="bc-logo bc-display">GXPass</span>
      </div>
    </div>
  );
};

export default CardFront;
