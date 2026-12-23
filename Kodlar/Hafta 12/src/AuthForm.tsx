import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { authMessage } from './authHelpers';

interface Props {
  title: string;
  buttonText: string;
  linkText: string;
  onSubmit: (email: string, password: string) => Promise<unknown>;
  onLinkPress: () => void;
}

// Giriş ve kayıt ekranlarının ortak formu
const AuthForm = ({ title, buttonText, linkText, onSubmit, onLinkPress }: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const mail = email.trim();
    if (!mail.includes('@')) {
      setError('Geçerli bir e-posta yazın.');
      return;
    }
    if (password.length < 6) {
      setError('Şifre en az 6 karakter olmalı.');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      await onSubmit(mail, password);
      // Başarılı olunca App içindeki onAuthStateChanged ana ekranı açar
    } catch (e) {
      setError(authMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.ekran}>
      <Text style={styles.baslik}>{title}</Text>

      <Text style={styles.etiket}>E-posta</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="ornek@eposta.com"
        placeholderTextColor="#6B7280"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.girdi}
      />

      <Text style={styles.etiket}>Şifre</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="En az 6 karakter"
        placeholderTextColor="#6B7280"
        autoCapitalize="none"
        secureTextEntry
        style={styles.girdi}
      />

      {error && <Text style={styles.hata}>{error}</Text>}

      <Pressable
        onPress={submit}
        disabled={loading}
        accessibilityRole="button"
        style={[styles.dugme, loading && styles.pasif]}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.dugmeMetni}>{buttonText}</Text>
        )}
      </Pressable>

      <Pressable onPress={onLinkPress} disabled={loading} accessibilityRole="button">
        <Text style={styles.baglanti}>{linkText}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  ekran: { flex: 1, padding: 24, paddingTop: 96, backgroundColor: '#F3F4F6' },
  baslik: { marginBottom: 32, fontSize: 28, fontWeight: '700', color: '#111827' },
  etiket: { marginBottom: 6, fontSize: 14, fontWeight: '600', color: '#374151' },
  girdi: {
    padding: 12,
    marginBottom: 16,
    borderRadius: 10,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  hata: { marginBottom: 16, fontSize: 14, color: '#B91C1C' },
  dugme: {
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#4338CA',
  },
  pasif: { opacity: 0.6 },
  dugmeMetni: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  baglanti: { padding: 16, fontSize: 15, textAlign: 'center', color: '#4338CA' },
});

export default AuthForm;
