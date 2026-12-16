import type { Meta, StoryObj } from '@storybook/react-vite';
import CardSettingsPanel from './CardSettingsPanel';
import type { CardVisibility } from '../../../types/businessCard';
import { useCardSettings } from '../../../hooks/cardSettings';

const ALL_AVAILABLE: CardVisibility = {
  title: true,
  level: true,
  history: true,
  languages: true,
  links: true,
  org: true,
};

// 実際に操作できるよう、useCardSettings とつないで表示する
const Playground = ({ availability }: { availability: CardVisibility }) => {
  const { settings, face, setTheme, toggleItem } = useCardSettings();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <CardSettingsPanel
        settings={settings}
        availability={availability}
        onThemeChange={setTheme}
        onToggleItem={toggleItem}
      />
      <pre style={{ margin: 0, fontSize: 11, color: '#c5d4ea' }}>
        {JSON.stringify({ face, ...settings }, null, 2)}
      </pre>
    </div>
  );
};

const meta: Meta<typeof Playground> = {
  title: 'Components/BusinessCard/CardSettingsPanel',
  component: Playground,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div style={{ background: '#0b2f63', padding: 28, width: 274 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    availability: ALL_AVAILABLE,
  },
};

export default meta;

type Story = StoryObj<typeof Playground>;

/* =========================
   すべての項目にデータがある
========================= */
export const Default: Story = {};

/* =========================
   カード情報がまだない（称号・LV・言語・リンク・所属がない）
========================= */
export const SomeUnavailable: Story = {
  args: {
    availability: {
      ...ALL_AVAILABLE,
      title: false,
      level: false,
      languages: false,
      links: false,
      org: false,
    },
  },
};
