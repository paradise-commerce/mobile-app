import Svg, { Path } from 'react-native-svg';

import {
  DEFAULT_COLOR,
  DEFAULT_SIZE,
  DEFAULT_STROKE_WIDTH,
  TabBarIconProps,
} from '@/shared/ui/icons/types';

export type ArrowDirection = 'right' | 'left' | 'up' | 'down';

const ROTATION_BY_DIRECTION: Record<ArrowDirection, string> = {
  right: '0deg',
  down: '90deg',
  left: '180deg',
  up: '270deg',
};

type ArrowIconProps = TabBarIconProps & {
  direction?: ArrowDirection;
  length?: number;
};

export function ArrowIcon({
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
  strokeWidth = DEFAULT_STROKE_WIDTH,
  direction = 'right',
  length = 24,
}: ArrowIconProps) {
  const height = 24;
  const tipX = length - 3;
  const headSize = 6;
  const d = `M3 12H${tipX}M${tipX} 12L${tipX - headSize} ${12 - headSize}M${tipX} 12L${tipX - headSize} ${12 + headSize}`;

  return (
    <Svg
      width={size * (length / height)}
      height={size}
      viewBox={`0 0 ${length} ${height}`}
      fill="none"
      style={{ transform: [{ rotate: ROTATION_BY_DIRECTION[direction] }] }}
    >
      <Path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}