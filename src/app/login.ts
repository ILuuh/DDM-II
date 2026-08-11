import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "#f5f5f5",
    },

    title: {
        fontSize: 42,
        color: "#000",
        fontWeight: "700",
        marginBottom: 5,
    },

    subtitle: {
        fontSize: 16,
        color: "#9a2",
        fontWeight: "700",
    },

    header: {
        width: "100%",
        flex: 1 / 3,
        alignItems: "center",
        justifyContent: "center",
    },

    logo: {
        width: 100,
        height: 130,
        resizeMode: "contain",
        marginBottom: 10,
    },

    main: {
        width: "90%",
        flex: 1 / 2,
        justifyContent: "center",
    },

    inputText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#333",
        marginBottom: 8,
    },

    input: {
        width: "100%",
        height: 50,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        paddingHorizontal: 15,
        fontSize: 16,
        marginBottom: 20,
    },

    footer: {
        width: "90%",
        flex: 1 / 3,
        alignItems: "center",
        justifyContent: "center",
    },

    button: {
        width: "80%",
        height: 50,
        backgroundColor: "rgba(47, 159, 30, 1)",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row"
    },

    buttonText:{
        marginLeft:15,
        fontSize: 20,
        color: "#fff",
        fontFamily: "Arial"
    }
});

export default styles;