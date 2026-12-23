import { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from '@react-native-firebase/auth';
import AuthForm from './AuthForm';
import RegisterScreen from './RegisterScreen';

const LoginScreen = () => {
  const [showRegister, setShowRegister] = useState(false);

  if (showRegister) {
    return <RegisterScreen onLoginPress={() => setShowRegister(false)} />;
  }

  return (
    <AuthForm
      title="Giriş Yap"
      buttonText="Giriş yap"
      linkText="Hesabınız yok mu? Kayıt olun"
      onSubmit={(email, password) =>
        signInWithEmailAndPassword(getAuth(), email, password)
      }
      onLinkPress={() => setShowRegister(true)}
    />
  );
};

export default LoginScreen;
