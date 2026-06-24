import {
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import styles from './style/style';
import { router } from 'expo-router';
import Header from '../components/header';
import { getCountries } from '../api/api';
import { useEffect, useState } from 'react';

export default function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCountries();
  }, []);

  async function loadCountries() {
    try {
      const data = await getCountries();
      setCountries(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  const item = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.countriesItems}
        onPress={() => {
          router.push({
            pathname: '/details',
            params: {
              id: item.alpha3Code,
              nome: item.translations.pt,
              capital: item.capital,
              regiao: item.region,
              populacao: item.population,
              moeda: item.currencies?.[0]?.name,
              area: item.area,
              lingua: item.languages?.[0]?.name,
              bandeira: item.flags.png,
            },
          });
        }}>
        <View>
          <Image
            source={{ uri: item.flags.png }}
            style={{
              width: 60,
              height: 40,
            }}
          />
        </View>
        <View style={styles.description}>
          <Text>{item.translations.pt}</Text>
          <Text style={styles.description}>Capital: {item.capital}</Text>
          <Text style={styles.description}>Região: {item.region}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <ActivityIndicator size="large" color="#0049cb" />

        <Text>Carregando países...</Text>
      </View>
    );
  } else {
    return (
      <View style={styles.body}>
        <Header icon="map" title="World Explorer" subtitle="Explore países do Mundo" />
        <View style={styles.container}>
          <FlatList
            data={countries}
            renderItem={item}
            keyExtractor={(item) => item.alpha3Code}
          />
        </View>
      </View>
    );
  }
}
