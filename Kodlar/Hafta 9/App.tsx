
// (1) tek nesne state, 
// (2) klavye ayarları, 
// (3) validate,
// (4) hata state'i ve gösterimi 
// (5) gönderim ve "Kayıt başarılı" mesajı.

import { useState } from 'react';
import {
  Button,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

// 1. Form verisinin şekli ve başlangıç değeri
interface RegisterData {
  name: string;
  email: string;
  password: string;
  notify: boolean;
}

const initial: RegisterData = {
  name: '',
  email: '',
  password: '',
  notify: false,
};

// 3. Doğrulama: her kural bir koşul ve bir hata mesajıdır
interface Errors {
  name?: string;
  email?: string;
  password?: string;
}

const validate = (form: RegisterData): Errors => {
  const errors: Errors = {};
  if (form.name.trim().length === 0) {
    errors.name = 'Ad boş olamaz';
  }
  if (!/\S+@\S+\.\S+/.test(form.email)) {
    errors.email = 'Geçerli bir e-posta girin';
  }
  if(!form.password){
    errors.password = "Şifre boş bırakılamaz"
  }
  else if (form.password.length < 6) {
    errors.password = 'En az 6 karakter olmalı';
  }
  else if (!/["A-ZÇĞİÖŞÜ"]/.test(form.password)){
    errors.password = "En az 1 büyük harf";
  }
  else if (!/["a-zçğıöşü"]/.test(form.password)){
    errors.password = "En az 1 küçük harf";
  }
  else if (!/[^"A-Za-z0-9ÇĞİÖŞÜçğıöşü\s"]/.test(form.password)){
    errors.password = "En az 1 özel karakter";
  }
  return errors;
};

// Etiketli alan: değer yukarıdan gelir, değişiklik yukarı çıkar
interface FieldProps {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  error?: string;
  keyboardType?: 'default' | 'email-address';
  secure?: boolean;
}

const Field = (p: FieldProps) => (
  <View style={styles.field}>
    <Text style={styles.label}>{p.label}</Text>
    <TextInput
      value={p.value}
      onChangeText={p.onChangeText}
      keyboardType={p.keyboardType ?? 'default'}
      secureTextEntry={p.secure}
      autoCapitalize={p.keyboardType === 'email-address' ? 'none' : 'sentences'}
      autoCorrect={false}
      style={[styles.input, p.error ? styles.inputError : null]}
    />
    {p.error ? <Text style={styles.errorText}>{p.error}</Text> : null}
  </View>
);

const App = () => {
  const [form, setForm] = useState<RegisterData>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  // 5. Gönderim: önce doğrula, hata yoksa başarı mesajı
  const submit = () => {
    const found = validate(form);
    setErrors(found);
    setDone(Object.keys(found).length === 0);
  };

  const isIos = Platform.OS === 'ios';

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={isIos ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Kayıt Ol</Text>

        <Field
          label="Ad"
          value={form.name}
          onChangeText={(t) => setForm({ ...form, name: t })}
          error={errors.name}
        />
        {/* 2. E-posta alanı: uygun klavye, büyük harf kapalı */}
        <Field
          label="E-posta"
          value={form.email}
          onChangeText={(t) => setForm({ ...form, email: t })}
          error={errors.email}
          keyboardType="email-address"
        />
        {/* 2. Şifre alanı: karakterler gizli */}
        <Field
          label="Şifre"
          value={form.password}
          onChangeText={(t) => setForm({ ...form, password: t })}
          error={errors.password}
          secure
        />

        <View style={styles.switchRow}>
          <Text style={styles.label}>Bildirimler</Text>
          <Switch
            value={form.notify}
            onValueChange={(v) => setForm({ ...form, notify: v })}
          />
        </View>

        <Button title="Kayıt ol" onPress={submit} color="#2563EB" />

        {done ? (
          <Text style={styles.success}>
            Kayıt başarılı: {form.name} ({form.email})
          </Text>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 24, gap: 16 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  field: { gap: 6 },
  label: { fontSize: 14, color: '#334155' },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  inputError: { borderColor: '#DC2626' },
  errorText: { color: '#DC2626', fontSize: 13 },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  success: { color: '#15803D', fontSize: 16, fontWeight: '600' },
});

export default App;
