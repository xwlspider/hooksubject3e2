import "./global.css"
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  const [cont, setCont] = useState(0);

  function incrementar() {
    setCont(cont + 1);
  }

  function decrementar() {
    setCont(cont - 1);
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Text>Contador: {cont}</Text>

      <Pressable
        onPress={incrementar}
        onLongPress={() => setCont(0)}
      >
        <Text>Incrementar</Text>
      </Pressable>

      <Pressable
        onPress={decrementar}
        onLongPress={() => setCont(0)}
      >
        <Text>Decrementar</Text>
      </Pressable>
    </View>
  );
}