import './CardSettingsPanel.css';
import type {
  CardItemKey,
  CardSettings,
  CardTheme,
  CardVisibility,
} from '../../../types/businessCard';
import { CARD_ITEMS } from '../cardItems';

interface CardSettingsPanelProps {
  settings: CardSettings;
  // 項目ごとに、載せるデータがあるか（ないものはチェックできない）
  availability: CardVisibility;
  onThemeChange: (theme: CardTheme) => void;
  onToggleItem: (key: CardItemKey) => void;
}

// note は、幅が狭いときに途中で折り返さないよう、まとめて次の行に送る部分
const THEMES: readonly { value: CardTheme; label: string; note?: string }[] = [
  { value: 'dark', label: 'ダーク' },
  { value: 'light', label: 'ライト', note: '（印刷向け）' },
];

const FACE_LABEL = { front: '表面', back: '裏面' } as const;

// 「SNS・Webサイト」などを、語の途中ではなく「・」の後でだけ折り返すようにする
const renderLabel = (label: string) =>
  label.split('・').map((part, i, parts) => (
    <span key={part} className="card-settings-nowrap">
      {part}
      {i < parts.length - 1 && '・'}
    </span>
  ));

// 名刺のテーマと、表示する項目を選ぶパネル
const CardSettingsPanel = ({
  settings,
  availability,
  onThemeChange,
  onToggleItem,
}: CardSettingsPanelProps) => (
  <div className="card-settings">
    <section className="card-settings-section">
      <h2 className="card-settings-heading">デザイン</h2>
      <div className="card-settings-themes" role="group" aria-label="名刺のテーマ">
        {THEMES.map((theme) => (
          <button
            key={theme.value}
            type="button"
            className={`card-settings-theme${
              settings.theme === theme.value ? ' card-settings-theme--selected' : ''
            }`}
            aria-pressed={settings.theme === theme.value}
            onClick={() => onThemeChange(theme.value)}
          >
            <span
              className={`card-settings-swatch card-settings-swatch--${theme.value}`}
              aria-hidden="true"
            />
            <span>
              {theme.label}
              {theme.note && <span className="card-settings-nowrap">{theme.note}</span>}
            </span>
          </button>
        ))}
      </div>
    </section>

    <section className="card-settings-section">
      <h2 className="card-settings-heading">表示する項目</h2>
      <ul className="card-settings-items">
        {CARD_ITEMS.map((item) => {
          const available = availability[item.key];
          return (
            <li key={item.key}>
              <label
                className={`card-settings-item${
                  available ? '' : ' card-settings-item--disabled'
                }`}
              >
                <input
                  type="checkbox"
                  checked={available && settings.visibility[item.key]}
                  disabled={!available}
                  onChange={() => onToggleItem(item.key)}
                />
                <span>{renderLabel(item.label)}</span>
                <span className="card-settings-face">
                  {available ? FACE_LABEL[item.face] : 'データなし'}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <p className="card-settings-note">
        名前・ID・アバター・QRコードは常に表示されます。
      </p>
    </section>
  </div>
);

export default CardSettingsPanel;
