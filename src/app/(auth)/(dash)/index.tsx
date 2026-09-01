import { View, Text, TouchableOpacity } from "react-native";
import estilo from "@/app/logincss";
import { useContext } from "react";
import { AuthContext } from "@/app/utils/authContext";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

function Dashboard() {
  const auth = useContext(AuthContext);
  return (
    <View>
      <Text> Dashboard - {auth.user?.email}</Text>

      <TouchableOpacity
        style={estilo.button}
        onPress={() => {
          auth.logOut();
        }}
      >
        <MaterialIcons name="logout" size={32} color="#fff" />
        <Text style={estilo.buttonTexto}> Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

export default Dashboard;
