# useCardSettings Hook

`useCardSettings` は、名刺作成画面の設定（テーマ・表示する項目）と、プレビューに出している面（表面／裏面）を管理するカスタム React フックです。

「名刺」タブと「QRのみ」タブを切り替えても設定が消えないように、タブより外側の `BusinessCardModal` で呼び出します。

## 使い方

```tsx
import { useCardSettings } from '../../../hooks/cardSettings';

const BusinessCardModal = () => {
  const cardSettings = useCardSettings();
  const { settings, face, setFace, setTheme, toggleItem } = cardSettings;

  return (
    <>
      <button onClick={() => setFace(face === 'front' ? 'back' : 'front')}>表裏を切り替え</button>
      <button onClick={() => setTheme('light')}>ライトにする</button>
      <label>
        <input
          type="checkbox"
          checked={settings.visibility.title}
          onChange={() => toggleItem('title')}
        />
        称号
      </label>
    </>
  );
};
```

## パラメータ

| パラメータ | 型                       | 説明                                                                   |
| ---------- | ------------------------ | ---------------------------------------------------------------------- |
| `initial`  | `Partial<CardSettings>?` | 初期値。省略した部分は `DEFAULT_CARD_SETTINGS`（ダーク・全項目表示）になる |

## 戻り値

| プロパティ   | 型                          | 説明                                                         |
| ------------ | --------------------------- | ------------------------------------------------------------ |
| `settings`   | `CardSettings`              | 今のテーマと、項目ごとの表示・非表示                         |
| `face`       | `'front' \| 'back'`         | プレビューに出している面                                     |
| `setFace`    | `(face: CardFace) => void`  | プレビューの面を切り替える                                   |
| `setTheme`   | `(theme: CardTheme) => void` | テーマを切り替える                                           |
| `toggleItem` | `(key: CardItemKey) => void` | 項目の表示・非表示を切り替え、プレビューをその項目がある面にする |

## 注意点

- `toggleItem` は、どの項目がどちらの面にあるかを `components/BusinessCard/cardItems.ts` の `CARD_ITEMS` で判断します。項目を増やすときは、`CardItemKey` と `CARD_ITEMS` の両方に足してください。
- データがない項目（例：カード情報がまだないユーザーの称号）も `visibility` は `true` のままです。チェックできるかどうかは `utils/businessCardData.ts` の `getAvailability` で判断します。
- 設定は保存しません。画面を閉じると初期値に戻ります。
