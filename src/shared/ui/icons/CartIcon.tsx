import Svg, { Circle, Path } from 'react-native-svg';

import {
  DEFAULT_COLOR,
  DEFAULT_SIZE,
  DEFAULT_STROKE_WIDTH,
  TabBarIconProps
} from "@/shared/ui/icons/types";

export function CartIcon({
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
  strokeWidth = DEFAULT_STROKE_WIDTH,
}: TabBarIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 5H5.5L7.4 14.2C7.6 15.2 8.5 16 9.5 16H17.5C18.5 16 19.3 15.3 19.5 14.4L20.8 8H6.2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="9.5" cy="19.5" r="1.2" fill={color} />
      <Circle cx="17.5" cy="19.5" r="1.2" fill={color} />
    </Svg>
  );
}