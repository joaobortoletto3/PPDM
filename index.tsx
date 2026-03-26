import { View, Text, StyleSheet} from 'react-native';
import AppBar from '../AppBar'; 

export default function Home() {
  return(
  <View style={styles.container}>

    <AppBar title="My Fitness App" />

    <View style={styles.content}>
      <Text style={styles.text}>Seja bem-vindo ao My Fitness App!</Text>
    </View>

  </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
    content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
    text: {
    fontSize: 18,
  },
});