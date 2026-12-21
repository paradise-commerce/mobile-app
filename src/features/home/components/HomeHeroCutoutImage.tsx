import React from 'react';

import {
  Dimensions,
  ImageSourcePropType,
  StyleSheet,
  View,
} from 'react-native';

import Svg, {
  Defs,
  Image as SvgImage,
  Mask,
  Path,
  Rect,
} from 'react-native-svg';

const { width } = Dimensions.get('window');
const CARD_W = width - 32;
const CARD_H = 440;
const CUT_W = 140;
const CUT_H = 210;
const R = 36;

interface HomeHeroCutoutImageProps {
  source: ImageSourcePropType;
}

export function HomeHeroCutoutImage({ source }: HomeHeroCutoutImageProps) {
  const cutoutPath = `
    M 0, 0
    L ${CUT_W + R}, 0
    Q ${CUT_W}, 0 ${CUT_W}, ${R}
    L ${CUT_W}, ${CUT_H - R}
    Q ${CUT_W}, ${CUT_H} ${CUT_W - R}, ${CUT_H}
    L ${R}, ${CUT_H}
    Q 0, ${CUT_H} 0, ${CUT_H + R}
    Z
  `;

  return (
    <View style={styles.cardWrapper}>
      <Svg width={CARD_W} height={CARD_H}>
        <Defs>
          <Mask id="transparentCutout">
            <Rect x="0" y="0" width={CARD_W} height={CARD_H} rx={R} fill="#FFFFFF" />
            <Path d={cutoutPath} fill="#000000" />
          </Mask>
        </Defs>

        <SvgImage
          width={CARD_W}
          height={CARD_H}
          preserveAspectRatio="xMidYMid slice"
          href={source}
          mask="url(#transparentCutout)"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    width: CARD_W,
    height: CARD_H,
  },
});
