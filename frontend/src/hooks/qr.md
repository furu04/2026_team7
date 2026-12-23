# useQr Hook

`useQr` は、指定したユーザーの QR コード画像を取得するカスタム React フックです。API（`GET /api/v1/cards/:user_name/qr`）が返す PNG 画像を受け取り、`<img>` に渡せる URL にします。ローディングやエラー状態も管理します。

## 使い方

```tsx
import { useQr } from '../../hooks/qr';

const QrImage = ({ user_name }: { user_name: string }) => {
  const { qrData, loading, error } = useQr(user_name);

  if (loading) return <p>QRコードを読み込み中…</p>;
  if (error || !qrData) return <p>QRコードを取得できませんでした</p>;

  return <img src={qrData.qr_image_url} alt="QRコード" />;
};
```

名刺のモーダル（`BusinessCardModal`）では、この戻り値を `QrState`（`loading` / `ready` / `error`）に変えて、名刺の裏面と「QRのみ」タブに渡しています。

## パラメータ

| パラメータ  | 型       | 説明                            |
| ----------- | -------- | ------------------------------- |
| `user_name` | `string` | QR コードを取得したいユーザー名 |

## 戻り値

| プロパティ | 型                   | 説明                                       |
| ---------- | -------------------- | ------------------------------------------ |
| `qrData`   | `QrResponse \| null` | QR 画像の URL（取得できるまでは `null`）   |
| `loading`  | `boolean`            | データ取得中かどうか                       |
| `error`    | `string \| null`     | エラーが発生した場合のメッセージ           |

## データ構造

### QrResponse

```ts
interface QrResponse {
  qr_image_url: string; // blob URL（blob:http://...）
}
```

## 注意点

- API は JSON ではなく PNG 画像を返す。受け取った画像から `URL.createObjectURL` で blob URL を作り、`qr_image_url` に入れている。
- 同じページから作る URL なので、名刺を PNG に書き出すとき（`html-to-image`）にもそのまま画像に入る。
- コンポーネントが消えたときや `user_name` が変わったときは、作った blob URL を解放する（`URL.revokeObjectURL`）。そのあとに届いた結果は使わない。
- `user_name` が変わるたびに API が呼ばれる。
