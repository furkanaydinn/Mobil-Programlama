import { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, Pressable, StyleSheet } from 'react-native';

const BASE = 'https://jsonplaceholder.typicode.com';

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(BASE + path, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Sunucu hatası: ${res.status}`);
  }
  return res.json();
}

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]); // data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const yukle = () => {
    setLoading(true);
    setError(null);
    getJson<Todo[]>('/todos?_limit=5')
      .then(setTodos)
      .catch(() => setError('Görevler yüklenemedi. Bağlantınızı kontrol edin.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    yukle();
  }, []);

  return (
    <View style={styles.ekran}>
      <Text style={styles.baslik}>Görevlerim</Text>
      <Text style={styles.altBaslik}>İlk beş görev</Text>

      {loading && (
        <View style={styles.orta}>
          <ActivityIndicator size="large" color="#4F46E5" />
          <Text style={styles.bilgi}>Yükleniyor...</Text>
        </View>
      )}

      {error && (
        <View style={styles.hataKutusu}>
          <Text style={styles.hataMetni}>{error}</Text>
          <Pressable
            onPress={yukle}
            accessibilityRole="button"
            style={({ pressed }) => [styles.dugme, pressed && styles.dugmeBasili]}
          >
            <Text style={styles.dugmeMetni}>Tekrar dene</Text>
          </Pressable>
        </View>
      )}

      {todos.map((t, i) => (
        <View key={t.id} style={styles.kart}>
          <View style={styles.numara}>
            <Text style={styles.numaraMetni}>{i + 1}</Text>
          </View>
          <Text style={styles.gorev}>{t.title}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  ekran: { flex: 1, padding: 24, paddingTop: 64, backgroundColor: '#F3F4F6' },
  baslik: { fontSize: 28, fontWeight: '700', color: '#111827' },
  altBaslik: { fontSize: 15, color: '#6B7280', marginTop: 4, marginBottom: 24 },

  orta: { alignItems: 'center', paddingVertical: 40 },
  bilgi: { marginTop: 12, fontSize: 15, color: '#6B7280' },

  hataKutusu: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
  },
  hataMetni: { fontSize: 15, color: '#991B1B', textAlign: 'center', marginBottom: 16 },
  dugme: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#B91C1C',
  },
  dugmeBasili: { opacity: 0.7 },
  dugmeMetni: { fontSize: 15, fontWeight: '600', color: '#FFFFFF' },

  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  numara: {
    width: 32,
    height: 32,
    marginRight: 12,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E0E7FF',
  },
  numaraMetni: { fontSize: 14, fontWeight: '700', color: '#4338CA' },
  gorev: { flex: 1, fontSize: 16, lineHeight: 22, color: '#1F2937' },
});

export default App;