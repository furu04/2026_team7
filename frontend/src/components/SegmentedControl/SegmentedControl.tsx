import './SegmentedControl.css';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  // 何を切り替えるボタンかを読み上げで伝える（例：「名刺の面」）
  ariaLabel: string;
  // 'sm' は表面／裏面の切り替えのような、少し小さいボタン
  size?: 'md' | 'sm';
  // true にすると横幅いっぱいに広げ、ボタンを等分する（スマホのタブなど）
  fullWidth?: boolean;
}

// 丸い切り替えボタン（タブ、表面／裏面、テーマで使い回す）
const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'md',
  fullWidth = false,
}: SegmentedControlProps<T>) => (
  <div
    className={`segmented segmented--${size}${fullWidth ? ' segmented--full' : ''}`}
    role="group"
    aria-label={ariaLabel}
  >
    {options.map((option) => {
      const selected = option.value === value;
      return (
        <button
          key={option.value}
          type="button"
          className={`segmented-button${selected ? ' segmented-button--selected' : ''}`}
          aria-pressed={selected}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      );
    })}
  </div>
);

export default SegmentedControl;
