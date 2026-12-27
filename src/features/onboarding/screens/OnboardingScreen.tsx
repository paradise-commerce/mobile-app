import { useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import type {
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';

import { colors } from '@/shared/theme';

import { OnboardingSlide } from '../components/OnboardingSlide';

import {
  onboardingLabels,
  onboardingPages,
} from '../onboardingContent';

import type { OnboardingPage } from '../onboardingContent';

import { completeOnboarding } from '../onboardingStorage';
import { styles } from './OnboardingScreen.styles';

export function OnboardingScreen() {
  const { width } = useWindowDimensions();

  const listRef = useRef<FlatList<OnboardingPage>>(null);
  const finishingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);

  const isLastPage =
    activeIndex === onboardingPages.length - 1;

  async function finishOnboarding() {
    if (finishingRef.current) return;

    finishingRef.current = true;
    setIsFinishing(true);

    try {
      await completeOnboarding();
    } catch {
      Alert.alert(onboardingLabels.saveError);
    } finally {
      finishingRef.current = false;
      setIsFinishing(false);
    }
  }

  function handleNext() {
    if (isFinishing) return;

    if (isLastPage) {
      void finishOnboarding();
      return;
    }

    listRef.current?.scrollToIndex({
      index: activeIndex + 1,
      animated: true,
    });
  }

  function handleScrollEnd(
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) {
    const offset = event.nativeEvent.contentOffset.x;
    const index = Math.round(offset / width);

    setActiveIndex(
      Math.max(
        0,
        Math.min(index, onboardingPages.length - 1),
      ),
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <FlatList
        ref={listRef}
        style={styles.slides}
        data={onboardingPages}
        horizontal
        pagingEnabled
        bounces={false}
        scrollEnabled={!isFinishing}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={handleScrollEnd}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        renderItem={({ item, index }) => (
          <OnboardingSlide
            page={item}
            width={width}
            index={index}
          />
        )}
      />

      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isLastPage
              ? 'Finish onboarding'
              : 'Next page'
          }
          disabled={isFinishing}
          onPress={handleNext}
          style={({ pressed }) => [
            styles.nextButton,
            pressed && styles.nextButtonPressed,
            isFinishing && styles.disabledButton,
          ]}
        >
          {isFinishing ? (
            <ActivityIndicator
              color={colors.deepBlack}
            />
          ) : (
            <>
              <Text style={styles.nextButtonText}>
                {onboardingLabels.next}
              </Text>

              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.deepBlack}
              />
            </>
          )}
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
