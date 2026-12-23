import './CardTab.css';
import type { BusinessCardData, CardFace, CardVisibility } from '../../../types/businessCard';
import type { UseCardSettingsResult } from '../../../hooks/cardSettings';
import SegmentedControl from '../../SegmentedControl/SegmentedControl';
import CardFront from '../CardFace/CardFront';
import CardBack from '../CardFace/CardBack';
import CardSettingsPanel from '../CardSettingsPanel/CardSettingsPanel';
import CardExportSheet from '../CardExportSheet/CardExportSheet';
import { useCardExport } from '../../../hooks/cardExport';
import type { ExportStatus } from '../../../hooks/cardExport';

interface CardTabProps {
  data: BusinessCardData;
  // 項目ごとに、載せるデータがあるか（getAvailability の結果）
  availability: CardVisibility;
  // 設定はモーダル側で持つ（「QRのみ」タブに切り替えても設定が消えないように）
  cardSettings: UseCardSettingsResult;
}

const FACE_OPTIONS = [
  { value: 'front', label: '表面' },
  { value: 'back', label: '裏面' },
] as const satisfies readonly { value: CardFace; label: string }[];

// 保存ボタンの下に出すメッセージ
const statusMessage = (status: ExportStatus, qrReady: boolean): string => {
  if (status === 'exporting') return '画像を作っています…';
  if (status === 'done') return '表面と裏面の2枚を保存しました';
  if (status === 'error') return '保存できませんでした。もう一度お試しください';
  // QR が入っていない名刺を保存しないよう、QR が用意できるまでは保存させない
  if (!qrReady) return 'QRコードの用意ができると保存できます';
  return '';
};

// 「名刺」タブ：プレビュー、設定、保存ボタン
const CardTab = ({ data, availability, cardSettings }: CardTabProps) => {
  const { settings, face, setFace, setTheme, toggleItem } = cardSettings;
  const { frontRef, backRef, exportPng, printPdf, status } = useCardExport(data.userName);

  const qrReady = data.qr.status === 'ready';
  const canSave = qrReady && status !== 'exporting';

  return (
    <div className="card-tab">
      <div className="card-tab-preview">
        <SegmentedControl
          ariaLabel="プレビューする面"
          size="sm"
          options={FACE_OPTIONS}
          value={face}
          onChange={setFace}
        />
        {/* 実寸の名刺を、画面の幅に合わせて拡大して見せる */}
        <div className="card-tab-frame">
          <div className="card-tab-scaler">
            {face === 'front' ? (
              <CardFront data={data} settings={settings} />
            ) : (
              <CardBack data={data} settings={settings} />
            )}
          </div>
        </div>
        <p className="card-tab-caption">
          実寸 91 × 55 mm（標準の名刺サイズ）
          <span className="card-tab-caption-png">・PNGは 1075 × 650 px（300dpi）で保存</span>
        </p>
      </div>

      <div className="card-tab-side">
        <div className="card-tab-settings">
          <CardSettingsPanel
            settings={settings}
            availability={availability}
            onThemeChange={setTheme}
            onToggleItem={toggleItem}
          />
        </div>

        <div className="card-tab-actions">
          <p className="card-tab-message" role="status">
            {statusMessage(status, qrReady)}
          </p>
          <div className="card-tab-buttons">
            <button
              type="button"
              className="card-tab-button card-tab-button--primary"
              onClick={exportPng}
              disabled={!canSave}
            >
              PNGで保存
            </button>
            <button
              type="button"
              className="card-tab-button"
              onClick={printPdf}
              disabled={!canSave}
            >
              PDFで保存<span className="card-tab-nowrap">（印刷用）</span>
            </button>
          </div>
        </div>
      </div>

      {/* 保存用に、両面を実寸で画面の外に置いておく */}
      <CardExportSheet data={data} settings={settings} frontRef={frontRef} backRef={backRef} />
    </div>
  );
};

export default CardTab;
