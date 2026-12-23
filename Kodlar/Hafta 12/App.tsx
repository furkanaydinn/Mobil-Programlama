import { useState, useEffect } from 'react';
import { View, Text, Button, ScrollView } from 'react-native';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import { logout } from './src/authHelpers';
import type { AppUser } from './src/authHelpers';
import LoginScreen from './src/LoginScreen';
import CartScreen from './src/CartScreen';

const App = () => {
  const [user, setUser] = useState<AppUser|null>(null);
  useEffect(() => {
    return onAuthStateChanged(getAuth(), setUser);
  }, []);
  if (!user) {
    return <LoginScreen />;
  }
  return (
    <ScrollView style={{ backgroundColor: '#F3F4F6' }} contentContainerStyle={{ paddingVertical: 40 }}>
      <View style={{ padding: 24 }}>
        <Text>Merhaba {user.email}</Text>
        <Button title="Çıkış" onPress={logout} />
        <CartScreen uid={user.uid} />
      </View>
    </ScrollView>
  );
};

export default App;
