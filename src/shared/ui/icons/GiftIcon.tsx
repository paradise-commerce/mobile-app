import Svg, { Path, Rect } from 'react-native-svg';

import {
  DEFAULT_COLOR,
  DEFAULT_SIZE,
  DEFAULT_STROKE_WIDTH,
  TabBarIconProps,
} from '@/shared/ui/icons/types';

export function GiftIcon({
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
  strokeWidth = DEFAULT_STROKE_WIDTH,
}: TabBarIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x="3"
        y="8"
        width="18"
        height="4"
        rx="1"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 8V21"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M19 12V19C19 20.1046 18.1046 21 17 21H7C5.89543 21 5 20.1046 5 19V12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7.5 8C6.67157 8 5.87716 7.67098 5.29137 7.08519C4.70558 6.4994 4.37656 5.70499 4.37656 4.87656C4.37656 4.04813 4.70558 3.25372 5.29137 2.66793C5.87716 2.08214 6.67157 1.75312 7.5 1.75312C10.5 1.75312 12 8 12 8C12 8 13.5 1.75312 16.5 1.75312C17.3284 1.75312 18.1228 2.08214 18.7086 2.66793C19.2944 3.25372 19.6234 4.04813 19.6234 4.87656C19.6234 5.70499 19.2944 6.4994 18.7086 7.08519C18.1228 7.67098 17.3284 8 16.5 8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
