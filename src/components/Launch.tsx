import { Image, View, Text } from 'react-native';
import { layout, usePalette } from '@/theme';
export default function Launch() {
  const c = usePalette();
  return (
    <View style={[layout.center, { backgroundColor: c.paper }]}>
      <Image style={{ width: 110, height: 110 }} source={require('../../assets/symbol.png')} />
      <Text style={{ fontSize: 42, color: c.ink }}>forme</Text>
    </View>
  );
}
