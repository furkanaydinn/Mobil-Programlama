import { getAuth, createUserWithEmailAndPassword } from '@react-native-firebase/auth';
import AuthForm from './AuthForm';

const RegisterScreen = ({ onLoginPress }: { onLoginPress: () => void }) => (
  <AuthForm
    title="Kayıt Ol"
    buttonText="Kayıt ol"
    linkText="Hesabınız var mı? Giriş yapın"
    onSubmit={(email, password) =>
      createUserWithEmailAndPassword(getAuth(), email, password)
    }
    onLinkPress={onLoginPress}
  />
);

export default RegisterScreen;
