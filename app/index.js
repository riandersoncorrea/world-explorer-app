import {
  View,
  Image,
  StyleSheet
} from 'react-native';

import Button from "../components/button"

export default function Home() {
  return (
    <View style={styles.container}>
      <Image style={styles.logo} source={require('../assets/logoApp.png')} />
      <Button iconName="map" text="Listar Países" screen ="countriesList"/>
      <Button iconName="information-circle" text="Sobre" screen ="about"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    height: '25%',
    gap: 10,
    
  }, 
  logo: {
    width: 250,
    height: 250
  }
});
