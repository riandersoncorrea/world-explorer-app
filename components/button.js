import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function Button(props) {
  return (
    <View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          router.push(`/${props.screen}`);
        }}>
        <Ionicons name={props.iconName} size={28} color="#fff" />
        <Text style={styles.textButton}>{props.text}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    backgroundColor: '#0049cb',
    width: 315,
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
