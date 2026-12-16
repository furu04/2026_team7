import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import SegmentedControl from './SegmentedControl';

const meta: Meta<typeof SegmentedControl> = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div style={{ background: '#0b2f63', padding: 24, width: 360 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof SegmentedControl>;

/* =========================
   モーダルのタブ
========================= */
export const Tabs: Story = {
  render: () => <TabsDemo />,
};

/* =========================
   表面／裏面（小さいサイズ）
========================= */
export const Small: Story = {
  render: () => <FaceDemo />,
};

/* =========================
   横幅いっぱい（スマホのタブ）
========================= */
export const FullWidth: Story = {
  render: () => <TabsDemo fullWidth />,
};

// 押すと切り替わるよう、状態を持たせた表示用の部品
function TabsDemo({ fullWidth = false }: { fullWidth?: boolean }) {
  const [value, setValue] = useState<'card' | 'qr'>('card');
  return (
    <SegmentedControl
      ariaLabel="表示するもの"
      fullWidth={fullWidth}
      value={value}
      onChange={setValue}
      options={[
        { value: 'card', label: '名刺' },
        { value: 'qr', label: 'QRのみ' },
      ]}
    />
  );
}

function FaceDemo() {
  const [value, setValue] = useState<'front' | 'back'>('front');
  return (
    <SegmentedControl
      ariaLabel="名刺の面"
      size="sm"
      value={value}
      onChange={setValue}
      options={[
        { value: 'front', label: '表面' },
        { value: 'back', label: '裏面' },
      ]}
    />
  );
}
