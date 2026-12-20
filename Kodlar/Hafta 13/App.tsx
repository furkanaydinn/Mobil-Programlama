
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  launchCamera,
  launchImageLibrary,
  type ImagePickerResponse,
} from 'react-native-image-picker';
import { kameraIzniIste } from './izinler';

const ProfilEkrani = () => {
  const [foto, setFoto] = useState<string | null>(null);
  const [mesaj, setMesaj] = useState('');

  // kamera ve galeri sonuçları
  const sonucuIsle = (sonuc: ImagePickerResponse) => {
    if (sonuc.didCancel) {
      setMesaj('Vazgeçildi');
      return;
    }
    if (sonuc.errorCode) {
      setMesaj(`Hata: ${sonuc.errorCode}`);
      return;
    }
    setFoto(sonuc.assets?.[0]?.uri ?? null);
    setMesaj('');
  };

  // kamera izni isteme
  const fotoCek = async () => {
    if (!(await kameraIzniIste())) return;
    const sonuc = await launchCamera({ mediaType: 'photo', quality: 0.7 });
    sonucuIsle(sonuc);
  };

  // galeriden fotograf sec
  const galeridenSec = async () => {
    const sonuc = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 1,
    });
    sonucuIsle(sonuc);
  };

  return (
    <View style={s.kap}>
      <Text style={s.baslik}>Profil</Text>

      {/* fotoğraf varsa göster, yoksa boş daire */}
      {foto ? (
        <Image source={{ uri: foto }} style={s.avatar} />
      ) : (
        <View style={[s.avatar, s.bos]}>
          <Text style={s.bosYazi}>Fotoğraf yok</Text>
        </View>
      )}

      <Pressable style={s.dugme} onPress={fotoCek}>
        <Text style={s.dugmeYazi}>Fotoğraf çek</Text>
      </Pressable>
      <Pressable style={[s.dugme, s.ikincil]} onPress={galeridenSec}>
        <Text style={[s.dugmeYazi, s.ikincilYazi]}>Galeriden seç</Text>
      </Pressable>

      {mesaj ? <Text style={s.mesaj}>{mesaj}</Text> : null}
    </View>
  );
};

const s = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
  baslik: { fontSize: 24, fontWeight: '700' },
  avatar: { width: 160, height: 160, borderRadius: 80 },
  bos: { backgroundColor: '#DCE5F3', alignItems: 'center', justifyContent: 'center' },
  bosYazi: { color: '#64748B' },
  dugme: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
    minWidth: 200,
    alignItems: 'center',
  },
  dugmeYazi: { color: '#FFFFFF', fontWeight: '600', fontSize: 16 },
  ikincil: { backgroundColor: '#EAF1FF' },
  ikincilYazi: { color: '#2563EB' },
  mesaj: { color: '#64748B' },
});

export default ProfilEkrani;
