# useCardExport Hook

`useCardExport` は、名刺を PNG 画像に保存したり、PDF 用に印刷したりするカスタム React フックです。

保存する名刺は、`CardExportSheet` が画面の外に実寸（344×208px）で置いている表面と裏面です。プレビューと同じ `CardFront` / `CardBack` を使うので、保存結果はプレビューと同じ見た目になります。

## 使い方

```tsx
import { useCardExport } from '../../../hooks/cardExport';
import CardExportSheet from '../CardExportSheet/CardExportSheet';

const CardTab = ({ data, settings }) => {
  const { frontRef, backRef, exportPng, printPdf, status } = useCardExport(data.userName);

  return (
    <>
      <button onClick={exportPng} disabled={status === 'exporting'}>PNGで保存</button>
      <button onClick={printPdf}>PDFで保存（印刷用）</button>
      <CardExportSheet data={data} settings={settings} frontRef={frontRef} backRef={backRef} />
    </>
  );
};
```

## パラメータ

| パラメータ | 型       | 説明                                   |
| ---------- | -------- | -------------------------------------- |
| `userName` | `string` | 保存するファイル名に使う ID（`user_name`） |

## 戻り値

| プロパティ  | 型                                           | 説明                                                         |
| ----------- | -------------------------------------------- | ------------------------------------------------------------ |
| `frontRef`  | `RefObject<HTMLDivElement \| null>`          | 表面の要素。`CardExportSheet` に渡す                         |
| `backRef`   | `RefObject<HTMLDivElement \| null>`          | 裏面の要素。`CardExportSheet` に渡す                         |
| `exportPng` | `() => Promise<void>`                        | `gxpass-{userName}-front.png` と `-back.png` を保存する       |
| `printPdf`  | `() => Promise<void>`                        | 印刷画面を開く。ユーザーが「PDFに保存」を選ぶと PDF になる  |
| `status`    | `'idle' \| 'exporting' \| 'done' \| 'error'` | PNG 保存の状態                                               |
| `error`     | `string \| null`                             | PNG 保存に失敗したときのメッセージ                           |

## しくみ

- **PNG**：`html-to-image` の `toPng` で、名刺の要素を 1075×650px（91×55mm を 300dpi）の画像にする。
  - 書き出す前に `document.fonts.ready` を待つ（フォントが読み込まれる前だと、別のフォントで画像になる）。
  - iOS Safari では 1 回目に画像やフォントが抜けることがあるので、2 回作って 2 回目を使う。
  - 2 枚続けてダウンロードすると止めるブラウザがあるので、2 枚目を少し遅らせる。Chrome では「複数ファイルのダウンロードを許可しますか」と聞かれることがある。
- **PDF**：`body` に `bc-printing` クラスを付けて `window.print()` を呼ぶ。
  - `CardExportSheet.css` の印刷用スタイルが、名刺以外を隠し、1 面を 1 ページ（91×55mm）にする。
  - 用紙サイズは名前付きページ（`@page bc-card`）にしているので、ほかのページを印刷するときには影響しない。
  - 印刷画面を閉じると（`afterprint`）、`bc-printing` を外す。

## 注意点

- 名刺の画像（アバター）は別のドメイン（GitHub）から読み込んでいる。画像に書き出せるよう、`CardFront` の `<img>` には `crossOrigin="anonymous"` を付けている。
- QR が用意できていない名刺を保存しないよう、`CardTab` では QR が `ready` になるまで保存ボタンを押せないようにしている。
- 用紙サイズの指定（`@page`）が効かないブラウザでは、名刺が A4 などの用紙に印刷される。
