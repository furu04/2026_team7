import type { Meta, StoryObj } from '@storybook/react-vite';
import QrTab from './QrTab';

// ネットワークなしで表示できるよう、QR は data URL で用意する
// （https://gxpass.example.com/cards/tech-taro/ を読み取れる本物の QR）
const SAMPLE_QR = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 33 33" shape-rendering="crispEdges"><path fill="#000" d="M0 0h7v1h-7zM8 0h1v1h-1zM11 0h3v1h-3zM15 0h2v1h-2zM18 0h1v1h-1zM22 0h2v1h-2zM26 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM10 1h1v1h-1zM12 1h3v1h-3zM16 1h1v1h-1zM18 1h3v1h-3zM26 1h1v1h-1zM32 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h3v1h-3zM14 2h5v1h-5zM20 2h2v1h-2zM26 2h1v1h-1zM28 2h3v1h-3zM32 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM11 3h1v1h-1zM15 3h3v1h-3zM19 3h1v1h-1zM21 3h3v1h-3zM26 3h1v1h-1zM28 3h3v1h-3zM32 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h6v1h-6zM16 4h1v1h-1zM19 4h1v1h-1zM22 4h1v1h-1zM26 4h1v1h-1zM28 4h3v1h-3zM32 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h3v1h-3zM14 5h2v1h-2zM20 5h2v1h-2zM23 5h2v1h-2zM26 5h1v1h-1zM32 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h7v1h-7zM8 7h1v1h-1zM10 7h3v1h-3zM17 7h5v1h-5zM24 7h1v1h-1zM0 8h1v1h-1zM4 8h1v1h-1zM6 8h4v1h-4zM12 8h1v1h-1zM15 8h1v1h-1zM17 8h2v1h-2zM20 8h2v1h-2zM23 8h1v1h-1zM25 8h5v1h-5zM32 8h1v1h-1zM0 9h1v1h-1zM2 9h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM9 9h2v1h-2zM14 9h5v1h-5zM21 9h1v1h-1zM23 9h1v1h-1zM25 9h1v1h-1zM29 9h2v1h-2zM0 10h4v1h-4zM6 10h2v1h-2zM10 10h6v1h-6zM18 10h1v1h-1zM23 10h3v1h-3zM29 10h1v1h-1zM31 10h1v1h-1zM0 11h1v1h-1zM3 11h2v1h-2zM8 11h2v1h-2zM12 11h2v1h-2zM16 11h1v1h-1zM22 11h2v1h-2zM31 11h2v1h-2zM3 12h1v1h-1zM5 12h5v1h-5zM11 12h3v1h-3zM16 12h1v1h-1zM19 12h1v1h-1zM22 12h1v1h-1zM24 12h1v1h-1zM26 12h4v1h-4zM1 13h2v1h-2zM5 13h1v1h-1zM7 13h1v1h-1zM10 13h3v1h-3zM14 13h1v1h-1zM17 13h5v1h-5zM24 13h2v1h-2zM27 13h1v1h-1zM29 13h2v1h-2zM0 14h1v1h-1zM2 14h1v1h-1zM4 14h1v1h-1zM6 14h3v1h-3zM14 14h2v1h-2zM18 14h1v1h-1zM20 14h1v1h-1zM23 14h4v1h-4zM28 14h2v1h-2zM31 14h1v1h-1zM4 15h1v1h-1zM7 15h1v1h-1zM13 15h5v1h-5zM21 15h2v1h-2zM24 15h3v1h-3zM2 16h1v1h-1zM4 16h3v1h-3zM8 16h2v1h-2zM17 16h1v1h-1zM19 16h1v1h-1zM21 16h4v1h-4zM26 16h1v1h-1zM28 16h1v1h-1zM31 16h1v1h-1zM0 17h3v1h-3zM5 17h1v1h-1zM7 17h1v1h-1zM10 17h1v1h-1zM14 17h3v1h-3zM18 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM29 17h3v1h-3zM3 18h1v1h-1zM6 18h3v1h-3zM10 18h1v1h-1zM12 18h1v1h-1zM14 18h2v1h-2zM17 18h1v1h-1zM20 18h4v1h-4zM27 18h1v1h-1zM29 18h1v1h-1zM1 19h1v1h-1zM3 19h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM9 19h3v1h-3zM13 19h2v1h-2zM17 19h2v1h-2zM20 19h2v1h-2zM23 19h1v1h-1zM25 19h1v1h-1zM27 19h1v1h-1zM31 19h2v1h-2zM0 20h3v1h-3zM5 20h2v1h-2zM9 20h2v1h-2zM12 20h1v1h-1zM14 20h2v1h-2zM18 20h1v1h-1zM20 20h1v1h-1zM24 20h1v1h-1zM26 20h1v1h-1zM28 20h2v1h-2zM31 20h2v1h-2zM0 21h1v1h-1zM2 21h4v1h-4zM7 21h4v1h-4zM14 21h1v1h-1zM16 21h1v1h-1zM19 21h1v1h-1zM22 21h3v1h-3zM29 21h3v1h-3zM3 22h1v1h-1zM5 22h3v1h-3zM11 22h1v1h-1zM16 22h1v1h-1zM19 22h1v1h-1zM21 22h1v1h-1zM23 22h3v1h-3zM27 22h2v1h-2zM31 22h1v1h-1zM2 23h4v1h-4zM8 23h1v1h-1zM14 23h1v1h-1zM17 23h5v1h-5zM24 23h4v1h-4zM31 23h2v1h-2zM0 24h2v1h-2zM5 24h3v1h-3zM9 24h1v1h-1zM11 24h2v1h-2zM15 24h1v1h-1zM17 24h1v1h-1zM20 24h9v1h-9zM31 24h1v1h-1zM8 25h1v1h-1zM14 25h2v1h-2zM17 25h2v1h-2zM21 25h4v1h-4zM28 25h1v1h-1zM30 25h1v1h-1zM0 26h7v1h-7zM8 26h1v1h-1zM10 26h1v1h-1zM13 26h3v1h-3zM18 26h1v1h-1zM20 26h1v1h-1zM24 26h1v1h-1zM26 26h1v1h-1zM28 26h2v1h-2zM31 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM9 27h2v1h-2zM12 27h2v1h-2zM15 27h1v1h-1zM22 27h1v1h-1zM24 27h1v1h-1zM28 27h1v1h-1zM0 28h1v1h-1zM2 28h3v1h-3zM6 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM12 28h5v1h-5zM19 28h1v1h-1zM22 28h1v1h-1zM24 28h6v1h-6zM32 28h1v1h-1zM0 29h1v1h-1zM2 29h3v1h-3zM6 29h1v1h-1zM10 29h1v1h-1zM12 29h1v1h-1zM14 29h1v1h-1zM17 29h5v1h-5zM24 29h1v1h-1zM26 29h3v1h-3zM30 29h2v1h-2zM0 30h1v1h-1zM2 30h3v1h-3zM6 30h1v1h-1zM11 30h1v1h-1zM15 30h1v1h-1zM18 30h1v1h-1zM20 30h9v1h-9zM30 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM9 31h1v1h-1zM12 31h7v1h-7zM21 31h4v1h-4zM0 32h7v1h-7zM8 32h1v1h-1zM11 32h1v1h-1zM13 32h1v1h-1zM17 32h1v1h-1zM19 32h7v1h-7zM32 32h1v1h-1z"/></svg>',
)}`;

const meta: Meta<typeof QrTab> = {
  title: 'Components/BusinessCard/QrTab',
  component: QrTab,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div style={{ background: '#0b2f63', minHeight: 640, display: 'flex' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    userName: 'tech-taro',
    cardUrl: 'https://gxpass.example.com/cards/tech-taro/',
    qr: { status: 'ready', imageUrl: SAMPLE_QR },
  },
};

export default meta;

type Story = StoryObj<typeof QrTab>;

/* =========================
   通常
========================= */
export const Default: Story = {};

/* =========================
   QR の読み込み中
========================= */
export const Loading: Story = {
  args: {
    qr: { status: 'loading' },
  },
};

/* =========================
   QR の取得に失敗した
========================= */
export const FetchError: Story = {
  args: {
    qr: { status: 'error' },
  },
};

/* =========================
   長い ID（折り返しの確認用）
========================= */
export const LongId: Story = {
  args: {
    userName: 'alexander-maximilian-johnson-dev',
    cardUrl: 'https://gxpass.example.com/cards/alexander-maximilian-johnson-dev/',
  },
};
