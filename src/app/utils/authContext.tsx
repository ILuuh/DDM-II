import {
  createContext,
  PropsWithChildren,
  use,
  useEffect,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface User {
  id: number;
  nome: string;
  email: string;
  avatar: string;
}

interface StorageProps {
  isLogeedIn: boolean;
  user?: User | null;
  token?: string | null;
}

type AuthContextProps = {
  isRead: boolean;
  isLogeedIn: boolean;
  user: User | null;
  logIn: (login: string, password: string) => void;
  logOut: () => void;
};

const myStorageKey = "key-myapp";

export const AuthContext = createContext<AuthContextProps>({
  isLogeedIn: false,
  isRead: false,
  logIn: (login: string, password: string) => {},
  logOut: () => {},
  user: null,
});

const AuthProvider = ({ children }: PropsWithChildren) => {
  const [isLogeedIn, setIsLogeedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isRead, setIsRead] = useState(false);

  //useEffect(() => {}, [isRead]);

  useEffect(() => {
    const getStorage = async () => {
      const jsonValue = await AsyncStorage.getItem(myStorageKey);
      if (jsonValue !== null) {
        const value = JSON.parse(jsonValue);
        console.log(`useEffect ${value.user.nome}`);
        setIsLogeedIn(value.isLogeedIn);
        setUser(value.user);
      }
      setIsRead(true);
    };
    getStorage();
  }, []);

  const getData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(myStorageKey);
      console.log(`getData: ${jsonValue}`);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      // error reading value
      console.log("Falha ao ler o storage");
    }
  };

  const storeData = async (value: StorageProps) => {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(myStorageKey, jsonValue);
    } catch (e) {
      // saving error
      console.log("Error ao salvar no storage");
    }
  };

  // Declarando classe de função
  const logIn = (login: string, password: string) => {
    storeData({ isLogeedIn: true });
    const payload: User = {
      id: 1,
      nome: login,
      email: login,
      avatar: "",
    };
    setUser(payload);
    storeData({ isLogeedIn: true, user: payload, token: "Aqui vem o token" });
  };
  //Usando função anonima
  const logOut = () => {
    setIsLogeedIn(false);
    storeData({ isLogeedIn: false });
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ isLogeedIn, logIn, logOut, user, isRead }}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthProvider;
