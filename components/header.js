import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import style from '../app/style/style';
import { router } from 'expo-router';

export default function Header(props) {
  return (
    <SafeAreaView style={styles.container}>
    <TouchableOpacity
          style={style.backButton}
          onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
      <View style={styles.titlebox}>
        <Ionicons name={props.icon} size={32} color="#fff" />
        <Text style={styles.title}> {props.title}</Text>
      </View>

      <Text style={styles.paragraph}>{props.subtitle}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    height: '25%',
  },
  title: {
    color: '#fff',
    fontSize: 25,
    fontWeight: 'bold',
  },
  paragraph: {
    fontSize: 12,
    color: '#fff',
    fontWeight: 'regular',
    textAlign: 'center',
  },
  titlebox: {
    flexDirection: 'row',
  },
});
