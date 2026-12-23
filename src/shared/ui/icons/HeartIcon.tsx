import Svg, { Path } from 'react-native-svg';

import {
  DEFAULT_COLOR,
  DEFAULT_SIZE,
  DEFAULT_STROKE_WIDTH,
  TabBarIconProps,
} from '@/shared/ui/icons/types';

type HeartIconProps = TabBarIconProps & {
  filled?: boolean;
};

export function HeartIcon({
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
  strokeWidth = DEFAULT_STROKE_WIDTH,
  filled = false,
}: HeartIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 20.2C11.7 20.2 11.4 20.1 11.2 19.9C6.8 16.2 4 13.4 4 9.7C4 7.1 6 5 8.5 5C10 5 11.3 5.7 12 6.8C12.7 5.7 14 5 15.5 5C18 5 20 7.1 20 9.7C20 13.4 17.2 16.2 12.8 19.9C12.6 20.1 12.3 20.2 12 20.2Z"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}