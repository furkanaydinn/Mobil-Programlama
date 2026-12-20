// kamera izinleri (kontrol, istek ve ret)

import { Alert, Linking, PermissionsAndroid, Platform } from 'react-native';


export async function kameraIzniIste(): Promise<boolean> {
  // iOS'ta izni kütüphane ilk kullanımda kendisi sorar (Info.plist açıklaması gerekir)
  if (Platform.OS !== 'android') return true;

  const izin = PermissionsAndroid.PERMISSIONS.CAMERA;

  // izin kontrolü
  if (await PermissionsAndroid.check(izin)) return true;

  // izin iste
  const sonuc = await PermissionsAndroid.request(izin, {
    title: 'Kamera izni',
    message: 'Profil fotoğrafı çekmek için kameraya ihtiyacımız var.',
    buttonPositive: 'İzin ver',
    buttonNegative: 'Şimdi değil',
  });

  if (sonuc === PermissionsAndroid.RESULTS.GRANTED) return true;

  if (sonuc === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
    // kamera iznini kalıcı reddet ve Alert ile uyarı ver
    Alert.alert(
      'Kamera izni kapalı',
      'Ayarlar > İzinler bölümünden kamera iznini açabilirsiniz.',
      [
        { text: 'Vazgeç', style: 'cancel' },
        { text: 'Ayarlara git', onPress: () => Linking.openSettings() },
      ],
    );
  } else {
    // Bir sonraki deneme yeniden sor
    Alert.alert('Kamera izni gerekli', 'İzin olmadan fotoğraf çekilemez.');
  }
  return false;
}
