import { useState, useEffect } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from '@react-native-firebase/firestore';

interface Product {
  id: number;
  name: string;
  price: number;
}

interface CartItem {
  id: string; // Firestore belge kimliği
  name: string;
  price: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Kablosuz Kulaklık', price: 1299 },
  { id: 2, name: 'Seramik Kupa', price: 149 },
  { id: 3, name: 'Dolma Kalem', price: 349 },
];

const CartScreen = ({ uid }: { uid: string }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Sepeti canlı dinler; ekran kapanınca dinlemeyi bırakır
  useEffect(() => {
    const cart = collection(getFirestore(), 'users', uid, 'cart');
    return onSnapshot(
      query(cart, orderBy('createdAt')),
      (snapshot) => {
        setItems(
          snapshot.docs.map((d) => {
            const data = d.data();
            return { id: d.id, name: data.name, price: data.price };
          }),
        );
        setLoading(false);
        setError(null);
      },
      () => {
        setLoading(false);
        setError('Sepet okunamadı. Firestore kurallarını kontrol edin.');
      },
    );
  }, [uid]);

  const addToCart = async (product: Product) => {
    setError(null);
    try {
      await addDoc(collection(getFirestore(), 'users', uid, 'cart'), {
        productId: product.id,
        name: product.name,
        price: product.price,
        createdAt: serverTimestamp(),
      });
    } catch {
      setError('Ürün sepete eklenemedi.');
    }
  };

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <View>
      <Text style={styles.baslik}>Ürünler</Text>
      {PRODUCTS.map((p) => (
        <View key={p.id} style={styles.satir}>
          <Text style={styles.ad}>
            {p.name} - {p.price} TL
          </Text>
          <Button title="Sepete ekle" onPress={() => addToCart(p)} />
        </View>
      ))}

      <Text style={styles.baslik}>Sepetim ({items.length})</Text>
      {loading && <ActivityIndicator />}
      {error && <Text style={styles.hata}>{error}</Text>}
      {!loading && !error && items.length === 0 && (
        <Text style={styles.bos}>Sepetiniz boş.</Text>
      )}
      {items.map((item) => (
        <View key={item.id} style={styles.satir}>
          <Text style={styles.ad}>{item.name}</Text>
          <Text style={styles.fiyat}>{item.price} TL</Text>
        </View>
      ))}
      {items.length > 0 && <Text style={styles.toplam}>Toplam: {total} TL</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  baslik: {
    marginTop: 24,
    marginBottom: 8,
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  ad: { flex: 1, marginRight: 12, fontSize: 16, color: '#111827' },
  fiyat: { fontSize: 16, fontWeight: '700', color: '#4338CA' },
  toplam: { marginTop: 8, fontSize: 18, fontWeight: '700', textAlign: 'right', color: '#111827' },
  bos: { fontSize: 15, color: '#6B7280' },
  hata: { marginBottom: 8, fontSize: 14, color: '#B91C1C' },
});

export default CartScreen;
