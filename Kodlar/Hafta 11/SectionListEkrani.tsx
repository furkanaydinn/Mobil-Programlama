import { useState } from 'react';
import { View, Text, TextInput, SectionList, StyleSheet } from 'react-native';

// 1. Product arayüzü ve test verisi
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

interface Section {
  title: string;
  data: Product[];
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Kablosuz Kulaklık', price: 1299, category: 'Elektronik' },
  { id: 2, name: 'Telefon Kılıfı', price: 199, category: 'Elektronik' },
  { id: 3, name: 'Bluetooth Hoparlör', price: 899, category: 'Elektronik' },
  { id: 4, name: 'Mekanik Klavye', price: 1749, category: 'Elektronik' },
  { id: 5, name: 'Pamuklu Tişört', price: 299, category: 'Giyim' },
  { id: 6, name: 'Kot Pantolon', price: 799, category: 'Giyim' },
  { id: 7, name: 'Spor Ayakkabı', price: 1899, category: 'Giyim' },
  { id: 8, name: 'Yün Kazak', price: 649, category: 'Giyim' },
  { id: 9, name: 'Kahve Makinesi', price: 2499, category: 'Mutfak' },
  { id: 10, name: 'Çelik Tencere', price: 1099, category: 'Mutfak' },
  { id: 11, name: 'Seramik Kupa', price: 149, category: 'Mutfak' },
  { id: 12, name: 'Bıçak Seti', price: 549, category: 'Mutfak' },
  { id: 13, name: 'Çizgili Defter', price: 89, category: 'Kırtasiye' },
  { id: 14, name: 'Dolma Kalem', price: 349, category: 'Kırtasiye' },
  { id: 15, name: 'Boya Kalemi Seti', price: 259, category: 'Kırtasiye' },
  { id: 16, name: 'Masa Takvimi', price: 119, category: 'Kırtasiye' },
];

// 5. Ürünleri kategoriye göre SectionList'in beklediği biçimde gruplar
const byCategory = (products: Product[]): Section[] => {
  const groups: Record<string, Product[]> = {};
  products.forEach((p) => {
    if (!groups[p.category]) {
      groups[p.category] = [];
    }
    groups[p.category].push(p);
  });
  return Object.keys(groups).map((title) => ({ title, data: groups[title] }));
};

// 2. Satır, ayırıcı ve boş durum bileşenleri
const ProductRow = ({ product }: { product: Product }) => (
  <View style={styles.satir}>
    <Text style={styles.ad}>{product.name}</Text>
    <Text style={styles.fiyat}>{product.price} TL</Text>
  </View>
);

const renderRow = ({ item }: { item: Product }) => <ProductRow product={item} />;

const renderHeader = ({ section }: { section: Section }) => (
  <Text style={styles.baslik}>
    {section.title} ({section.data.length})
  </Text>
);

const Ayirici = () => <View style={styles.ayirici} />;

const BosDurum = () => <Text style={styles.bos}>Ürün bulunamadı.</Text>;

const App = () => {
  const [q, setQ] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // 4. Ürün adına göre süzme
  const shown = PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(q.toLowerCase()),
  );

  // 3. Aşağı çekerek yenileme (test verisi sabit olduğu için 1 saniye bekler)
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={{ flex: 1, padding: 24, paddingTop: 64, backgroundColor: '#F3F4F6' }}>
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder="Ürün ara..."
        placeholderTextColor="#6B7280"
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.arama}
      />
      <SectionList
        sections={byCategory(shown)}
        renderItem={renderRow}
        renderSectionHeader={renderHeader}
        stickySectionHeadersEnabled
        keyExtractor={(item) => String(item.id)}
        ItemSeparatorComponent={Ayirici}
        ListEmptyComponent={BosDurum}
        refreshing={refreshing}
        onRefresh={onRefresh}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  arama: {
    padding: 12,
    marginBottom: 16,
    borderRadius: 10,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  baslik: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    fontSize: 15,
    fontWeight: '700',
    color: '#3730A3',
    backgroundColor: '#E0E7FF',
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  ad: { flex: 1, marginRight: 12, fontSize: 16, fontWeight: '600', color: '#111827' },
  fiyat: { fontSize: 16, fontWeight: '700', color: '#4338CA' },
  ayirici: { height: 1, backgroundColor: '#E5E7EB' },
  bos: { marginTop: 40, fontSize: 16, textAlign: 'center', color: '#6B7280' },
});

export default App;
