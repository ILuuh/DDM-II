import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
  Alert,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Link, useRouter } from "expo-router";
import { useState } from "react";
import styles from "./login";

export default function Login() {
  //const [variavel, setVariavel] = useState<tipagem>();

  const [login, setLogin] = useState<String>();
  const [password, setPassword] = useState<String>();
  const router = useRouter();

  function onClicAcessar(text: string) {
    console.log(text, login, password);
    if (login == "test" && password == "123") {
      router.navigate("/(dash)/dashboard");
    } else {
      Alert.alert("Senha ou Usuário Inválidos!!!");
    }
    return;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          style={styles.logo}
          source={require("@/assets/images/favicon.png")}
        ></Image>
        <Text style={styles.title}>Login de acesso</Text>
        <Text style={styles.subtitle}> Bem-vindo ao sistema</Text>
      </View>

      <View style={styles.main}>
        <Text style={styles.inputText}> Login</Text>
        <TextInput
          style={styles.input}
          onChangeText={(value) => {
            setLogin(value);
          }}
          placeholder="Informe login de acesso..."
          maxLength={100}
          keyboardType="email-address"
          secureTextEntry
        />

        <View>
          <Text style={styles.inputText}> Senha</Text>

          <TextInput
            style={styles.input}
            onChangeText={(value) => {
              setPassword(value);
            }}
            placeholder="Informe a sua senha..."
            maxLength={12}
            secureTextEntry
          />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.subtitle}>
          Não tem cadastro?
          <Link href={"/register"} style={styles.link}>
            <Text> Registre-se aqui!</Text>
          </Link>
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            onClicAcessar("botao da tela");
          }}
        >
          <MaterialIcons name="check-circle" size={24} color="#fff" />
          <Text style={styles.buttonText}>Acessar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
