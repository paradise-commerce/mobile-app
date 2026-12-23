import { useState }                       from 'react';
import { ActivityIndicator, Image, View } from 'react-native';
import { colors }                         from '@/shared/theme';
import { FILLET_SIZE, styles }            from './HeroBackground.styles';
import Svg, { Path }                      from "react-native-svg";

type HeroBackgroundProps = {
  imageUrl?: string | null;
};

export function HeroBackground({ imageUrl }: HeroBackgroundProps) {
  const [isLoading, setIsLoading] = useState(Boolean(imageUrl));
  const [hasError,  setHasError]  = useState(false);

  const showImage = Boolean(imageUrl) && !hasError;

  return (
    <View style={styles.placeholderContainer}>
      {showImage ? (
        <Image
          source={{ uri: imageUrl as string }}
          style={styles.backgroundImage}
          resizeMode="cover"
          onLoadStart={() => setIsLoading(true)}
          onLoadEnd={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
        />
      ) : null}

      {isLoading && showImage ? (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator color={colors.goldenYellow} />
        </View>
      ) : null}

      <View style={styles.cutoutCircle} pointerEvents="none" />

      <Svg
        width={FILLET_SIZE}
        height={FILLET_SIZE}
        viewBox={`0 0 ${FILLET_SIZE} ${FILLET_SIZE}`}
        style={styles.topFillet}
        pointerEvents="none"
      >
        <Path
          d="M0,0 L44,0 C16,0 10,16 10,44 L0,44 Z"
          fill={colors.deepBlack}
        />
      </Svg>

      <Svg
        width={FILLET_SIZE}
        height={FILLET_SIZE}
        viewBox={`0 0 ${FILLET_SIZE} ${FILLET_SIZE}`}
        style={styles.leftFillet}
        pointerEvents="none"
      >
        <Path
          d="M0,0 L0,44 C0,16 16,4 44,4 L44,0 Z"
          fill={colors.deepBlack}
        />
      </Svg>
    </View>
  );
}
