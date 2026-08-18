import { Ionicons } from "@expo/vector-icons";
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
import styles from "./registrar";

export default function Register() {
  //const [variavel, setVariavel] = useState<tipagem>();

  const [login, setLogin] = useState<String>();
  const [password, setPassword] = useState<String>();
  const [name, setName] = useState<String>();
  const router = useRouter();

  function onClicAcessar(text: string) {
    console.log(text, login, password);
    if (name !== "" && login !== "" && password !== "") {
      router.navigate("/_sitemap");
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
        <Text style={styles.title}>Registro de Usuário</Text>
        <Text style={styles.subtitle}> Bem-vindo ao sistema</Text>
      </View>

      <View style={styles.main}>
        <Text style={styles.inputText}> Nome Completo</Text>
        <TextInput
          style={styles.input}
          onChangeText={(value) => {
            setName(value);
          }}
          placeholder="Informe login de acesso..."
          maxLength={100}
          keyboardType="ascii-capable"
          secureTextEntry
        />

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
          Já possui cadastro?
          <Link href={"/"} style={styles.link}>
            <Text> Acesse aqui! </Text>
          </Link>
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            onClicAcessar("botao da tela");
          }}
        >
          <Ionicons name="checkmark-circle" size={24} color="#fff" />
          <Text style={styles.buttonText}>Cadastrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
