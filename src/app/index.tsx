import { Image, View, Text } from 'react-native';
export default function Launch() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F7F5EE',
      }}
    >
      <Image style={{ width: 110, height: 110 }} source={require('../../assets/symbol.png')} />
      <Text style={{ fontSize: 42, color: '#171714' }}>forme</Text>
    </View>
  );
}
