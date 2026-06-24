import {
  Text,
  View,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import styles from './style/style';
import { router, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function Details() {
  const params = useLocalSearchParams();
  const details = [
    {
      id: '1',
      title: 'Capital',
      value: params.capital,
      icon: 'office-building',
    },
    {
      id: '2',
      title: 'Região',
      value: params.regiao,
      icon: 'earth',
    },
    {
      id: '3',
      title: 'População',
      value: params.populacao,
      icon: 'account-group',
    },
    {
      id: '4',
      title: 'Moeda',
      value: params.moeda,
      icon: 'currency-usd',
    },
    {
      id: '5',
      title: 'Área',
      value: params.area,
      icon: 'map',
    },
    {
      id: '6',
      title: 'Língua',
      value: params.lingua,
      icon: 'chat',
    },
  ];

  const detailsItems = ({ item }) => {
    return (
      <View style={styles.items}>
        <View>
          <MaterialCommunityIcons name={item.icon} size={32} color="#0049cb" />
        </View>
        <View style={styles.description}>
          <Text>{item.title}</Text>
          <Text style={styles.description}>{item.value}</Text>
        </View>
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.body}>
      <View style={styles.headerImageContainer}>
        <Image source={{ uri: params.bandeira }} style={styles.headerImage} />

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
      <View style={styles.container}>
        <View style={styles.flag}>
          <Image
            source={{ uri: params.bandeira }}
            style={{
              width: 140,
              height: 90,
              borderRadius: 15,
            }}
          />
        </View>

        <Text style={styles.countryName}>{params.nome}</Text>
        <FlatList
          data={details}
          renderItem={detailsItems}
          keyExtractor={(item) => item.id}></FlatList>
      </View>
    </SafeAreaView>
  );
}
