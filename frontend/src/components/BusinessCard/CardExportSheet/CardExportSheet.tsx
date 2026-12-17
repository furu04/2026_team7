import type { RefObject } from 'react';
import { createPortal } from 'react-dom';
import './CardExportSheet.css';
import type { BusinessCardData, CardSettings } from '../../../types/businessCard';
import CardFront from '../CardFace/CardFront';
import CardBack from '../CardFace/CardBack';

interface CardExportSheetProps {
  data: BusinessCardData;
  settings: CardSettings;
  frontRef: RefObject<HTMLDivElement | null>;
  backRef: RefObject<HTMLDivElement | null>;
}

// 保存用に、表面と裏面を実寸で並べておく（画面には見えない）
// - PNG は、ここにある名刺の要素から作る
// - PDF（印刷）のときは、これだけを表示して 1 面 1 ページで印刷する
// プレビューと同じ CardFront / CardBack を使うので、見た目は必ずプレビューと同じになる
const CardExportSheet = ({ data, settings, frontRef, backRef }: CardExportSheetProps) =>
  // 印刷のときに「body の直下にあるもの以外を隠す」ため、body の直下に置く
  createPortal(
    <div className="bc-export-sheet" aria-hidden="true">
      <CardFront ref={frontRef} data={data} settings={settings} />
      <CardBack ref={backRef} data={data} settings={settings} />
    </div>,
    document.body,
  );

export default CardExportSheet;
