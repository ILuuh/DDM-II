import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";


import styles from "./login";

export default function Login() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image style={styles.logo} source={require("@/assets/images/favicon.png")}></Image>
        <Text style={styles.title}>Login de acesso</Text>
        <Text style={styles.subtitle}> Bem-vindo ao sistema</Text>
      </View>

      <View style={styles.main}>
        <Text style={styles.inputText}> Usuário</Text>
        <TextInput style={styles.input} />

        <View>
          <Text style={styles.inputText}> Senha</Text>
          <TextInput style={styles.input} />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.subtitle}>Não tem cadastro? Registre-se aqui!</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            console.log("Salvou")
          }}>
          <Ionicons name="checkmark-circle" size={24} color="#fff" />
          <Text style={styles.buttonText}>Acessar</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}
