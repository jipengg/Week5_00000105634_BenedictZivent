import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs initialRouteName="index">
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="userList" options={{ title: 'Users' }} />
      <Tabs.Screen name="email" options={{ title: 'Email' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
