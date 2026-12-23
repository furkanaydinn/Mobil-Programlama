import { getAuth, signOut } from '@react-native-firebase/auth';

// Uygulamada kullandığımız kullanıcı bilgileri
export interface AppUser {
  uid: string;
  email: string | null;
}

// Firebase hata kodlarını Türkçe mesaja çevirir
export const authMessage = (error: unknown): string => {
  const code = (error as { code?: string } | null)?.code;
  switch (code) {
    case 'auth/invalid-email':
      return 'E-posta adresi geçersiz.';
    case 'auth/email-already-in-use':
      return 'Bu e-posta ile zaten bir hesap var.';
    case 'auth/weak-password':
      return 'Şifre çok zayıf. En az 6 karakter kullanın.';
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'E-posta veya şifre hatalı.';
    case 'auth/user-disabled':
      return 'Bu hesap devre dışı bırakılmış.';
    case 'auth/too-many-requests':
      return 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.';
    case 'auth/network-request-failed':
      return 'İnternet bağlantınızı kontrol edin.';
    case 'auth/operation-not-allowed':
      return 'E-posta/Şifre girişi Firebase konsolunda etkin değil.';
    default:
      return 'Bir hata oluştu. Tekrar deneyin.';
  }
};

export const logout = () => {
  signOut(getAuth()).catch((e) => console.warn('Çıkış yapılamadı', e));
};
