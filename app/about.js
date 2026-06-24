import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';

import Header from '../components/header';
import style from './style/style';

export default function About() {
  return (
    <View style={style.body}>
      <Header title="ApiCountries" />

      <View style={styles.container}>
        <Text style={{ textAlign: 'justify', padding: 15 }}>
          A ApiCountries é uma API REST gratuita que fornece informações
          completas e confiáveis sobre países, incluindo capitais, regiões,
          idiomas, moedas, bandeiras, códigos ISO, população e diversos outros
          dados geográficos.
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            Linking.openURL('https://www.apicountries.com');
          }}>
          <Text style={styles.textButton}>Saiba mais</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'start',
    backgroundColor: '#F3F3F4',
    padding: 3,
    borderTopRightRadius: 12,
    borderTopLeftRadius: 12,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#0049cb',
    width: 305,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    gap: 8,
  },

  textButton: {
    color: '#fff',
    fontSize: 18,
  },
});
