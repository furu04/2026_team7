import type { Meta, StoryObj } from '@storybook/react-vite';
import CardTab from './CardTab';
import type { BusinessCardData, CardVisibility } from '../../../types/businessCard';
import { useCardSettings } from '../../../hooks/cardSettings';
import { getAvailability } from '../../../utils/businessCardData';

const SAMPLE_DATA: BusinessCardData = {
  displayName: 'Tech Taro',
  userName: 'tech-taro',
  avatarUrl: `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6"><rect width="6" height="6" fill="#f2f2f2"/><rect x="1" y="1" width="4" height="4" fill="#5b8def"/></svg>',
  )}`,
  joinedAt: '2020-01-01',
  updatedAt: '2026-02-17T14:30:00Z',
  cardUrl: 'https://gxpass.example.com/cards/tech-taro/',
  qr: { status: 'loading' },
  title: '静寂のナイトウォッチ',
  level: 45,
  languages: ['Go', 'TypeScript', 'html'],
  links: ['github.com/tech-taro', 'x.com/tech_taro', 'example.com'],
  company: 'Tech Company',
  location: 'Tokyo, Japan',
};

// useCardSettings とつないで、実際に操作できるようにする
const Playground = ({ data, availability }: { data: BusinessCardData; availability: CardVisibility }) => {
  const cardSettings = useCardSettings();
  return <CardTab data={data} availability={availability} cardSettings={cardSettings} />;
};

const meta: Meta<typeof Playground> = {
  title: 'Components/BusinessCard/CardTab',
  component: Playground,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div style={{ background: '#0b2f63', height: 650, display: 'flex' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    data: SAMPLE_DATA,
    availability: getAvailability(SAMPLE_DATA),
  },
};

export default meta;

type Story = StoryObj<typeof Playground>;

export const Default: Story = {};
