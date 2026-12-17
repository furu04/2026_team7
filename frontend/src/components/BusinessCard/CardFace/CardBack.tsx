// LV と GXPass のロゴに使う英数字のフォント（太字・ラテン文字だけを読み込む）
import '@fontsource/rajdhani/latin-700.css';
import './CardFace.css';
import type { CardFaceProps } from './CardFront';

// 裏面に載せるリンクの最大数（これ以上は名刺に収まらない）
const MAX_LINKS = 3;

// 線だけのアイコン（色は文字色に合わせる）
const LinkIcon = () => (
  <svg className="bc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
    <path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
  </svg>
);

const CompanyIcon = () => (
  <svg className="bc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 21V5l8-2v18M12 9h8v12M3 21h18" />
  </svg>
);

const LocationIcon = () => (
  <svg className="bc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

const CardBack = ({ data, settings, ref }: CardFaceProps) => {
  const { theme, visibility } = settings;

  const links = data.links.slice(0, MAX_LINKS);
  const showLinks = visibility.links && links.length > 0;
  const showOrg = visibility.org && (!!data.company || !!data.location);

  // 表示用に「https://」と最後の「/」を外す
  const displayUrl = data.cardUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '');

  return (
    <div ref={ref} className={`bc-face bc-face--${theme}`}>
      <div className="bc-back-main">
        <div className="bc-qr">
          {data.qr.status === 'ready' && (
            <img src={data.qr.imageUrl} alt="スキルカードのURLのQRコード" />
          )}
          {data.qr.status === 'loading' && (
            <span className="bc-qr-message">QRコードを読み込み中…</span>
          )}
          {data.qr.status === 'error' && (
            <span className="bc-qr-message bc-qr-message--error" role="alert">
              QRコードを取得できませんでした
            </span>
          )}
        </div>

        <div className="bc-back-info">
          <span className="bc-label">スキルカードはこちら</span>
          <span className="bc-url">{displayUrl}</span>

          {showLinks && (
            <ul className="bc-list" aria-label="SNS・Webサイト">
              {links.map((link) => (
                <li key={link}>
                  <LinkIcon />
                  <span>{link}</span>
                </li>
              ))}
            </ul>
          )}

          {showOrg && (
            <ul className="bc-list" aria-label="所属・地域">
              {data.company && (
                <li>
                  <CompanyIcon />
                  <span>{data.company}</span>
                </li>
              )}
              {data.location && (
                <li>
                  <LocationIcon />
                  <span>{data.location}</span>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>

      <div className="bc-footer">
        <span className="bc-owner">
          {data.displayName} <span className="bc-sub">@{data.userName}</span>
        </span>
        <span className="bc-logo bc-display">GXPass</span>
      </div>
    </div>
  );
};

export default CardBack;
