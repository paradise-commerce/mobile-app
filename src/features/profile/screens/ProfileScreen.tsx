import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import { useTabBarInset } from '@/shared/components/TabBar';

import { useSignOut } from '../hooks/useSignOut';
import { styles } from './ProfileScreen.styles';

export function ProfileScreen() {
  const tabBarInset = useTabBarInset();

  const {
    isSigningOut,
    confirmSignOut,
  } = useSignOut();

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: tabBarInset },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          Профіль
        </Text>

        <View style={styles.accountCard}>
          <Text style={styles.accountTitle}>
            Мій акаунт
          </Text>

          <Text style={styles.accountDescription}>
            Ви увійшли до свого акаунта PARADISE.
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            disabled={isSigningOut}
            onPress={confirmSignOut}
            accessibilityRole="button"
            accessibilityState={{
              disabled: isSigningOut,
              busy: isSigningOut,
            }}
            style={({ pressed }) => [
              styles.signOutButton,
              pressed && styles.buttonPressed,
              isSigningOut && styles.buttonDisabled,
            ]}
          >
            {isSigningOut && (
              <ActivityIndicator
                size="small"
                color="#EF6666"
              />
            )}

            <Text style={styles.signOutText}>
              {isSigningOut
                ? 'Вихід...'
                : 'Вийти з акаунта'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}