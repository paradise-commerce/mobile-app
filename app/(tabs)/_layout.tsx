import { Tabs }   from 'expo-router';
import { TabBar } from '@/shared/components/TabBar';

const TABS = [
  { name: 'index',   title: 'Головна' },
  { name: 'search',  title: 'Пошук'   },
  { name: 'catalog', title: 'Каталог' },
  { name: 'cart',    title: 'Кошик'   },
  { name: 'profile', title: 'Профіль' },
] as const;

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        headerTitleAlign: 'center',
      }}
    >
      {TABS.map(({ name, title }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
          }}
        />
      ))}
    </Tabs>
  );
}
