import { View, Text, StyleSheet, Image, Button, Alert } from "react-native";

export default function App() {
  return (
    <View style={style.container}>
      <Image
        source={{
          uri: "https://www.petlove.com.br/static/pets/dog/117955/hd_1531005792-photo.jpg",
        }}
        style={style.imagem}
      />

      <Text style={style.texto}>PRINCESA</Text>

      <Button
        title="Clique aqui"
        color="green"
        onPress={() => Alert.alert("AU AU AU", "Princesa e Belinha te mandaram um BEIJO!")}
      />

      <Text style={style.textopq}>Princesa era uma cachorrinha elegante que vivia grandes aventuras no quintal.
Sua melhor amiga, Belinha, era alegre e sempre pronta para brincar.
Juntas, transformavam o quintal em um reino cheio de imaginação e diversão.
No fim do dia, descansavam felizes, unidas por uma amizade verdadeira.</Text>

    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 12,
    borderColor: "green",
    borderRadius: 35,
    padding: 20,
  },

  texto: {
    fontSize: 35,
    fontFamily: "calibri",
    color: "green",
    marginBottom: 25,
    padding:20,
  },

    textopq: {
    fontSize: 16,
    fontFamily: "arial",
    color: "green",
    marginBottom: 25,
    textAlign: "justify",
    padding:40,
  },

  imagem: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 5,
    marginBottom: 20,
    borderColor: "green",
    padding: 20,

  },
});