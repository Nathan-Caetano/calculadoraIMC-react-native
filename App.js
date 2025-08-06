import { useState } from "react";
import { requestFormReset } from "react-dom";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";

export default function App() {
  const [peso, setPeso] = useState();
  const [altura, setAltura] = useState();
  const [resultado, setResultado] = useState("");
  const [error, setError] = useState("");

  const [classificacao, setClassificacao] = useState("");

  const calcularIMC = () => {
    let pesoFormatado = parseFloat(peso)
    let alturaFormatada = parseFloat(altura)

    if (isNaN(pesoFormatado) || isNaN(alturaFormatada)) {
      setError("Valores não numéricos!")
      setResultado("")
      setClassificacao("")
      return;
    }

    setError("")

    alturaFormatada = alturaFormatada/100

    let imc = pesoFormatado / (alturaFormatada * alturaFormatada)
    setResultado(imc.toFixed(2))

    const classificar = (imc) => {
      if (imc < 18.5) { return "Abaixo do peso"}
      if (imc < 24.9) { return "Peso normal"}
      if (imc < 29.9) { return "Sobrepeso"}
      if (imc < 34.9) { return "Obesidade grau 1"}
      if (imc < 39.9) { return "Obesidade grau 2"}
      else return "Obesidade grau 3 (severa)"
    }

    setClassificacao(classificar(imc))

  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.titulo}>Calculadora de IMC</Text>

        <TextInput
          style={styles.input}
          placeholder="Insira seu peso em Kg (ex 110)"
          value={peso}
          onChangeText={setPeso}
        />

        <TextInput
          style={styles.input}
          placeholder="Insira seu altura em cm (ex 187)"
          value={altura}
          onChangeText={setAltura}
        />

        <TouchableOpacity
          style={styles.botao}
          onPress={calcularIMC}
        >
          <Text style={styles.textBotao}>Calcular</Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.resultado}>{resultado}</Text>
          <Text style={styles.resultado}>{classificacao}</Text>
          <Text style={[styles.error , styles.resultado]}>{error}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E7E6E7",
    alignItems: "center",
    justifyContent: "center",
  },

  formContainer: {
    backgroundColor: "#3A3238",
    alignItems: "center",
    padding: "40px",
    borderRadius: "20px",
    gap: "20px",
  },

  titulo: {
    fontSize: "30px",
    color: "#E7E6E7",
    marginBottom: "20px",
  },

  input: {
    backgroundColor: "#E7E6E7",
    padding: "10px",
    width: "100%",
    borderRadius: "5px",
  },

  botao: {
    backgroundColor: "#A300E8",
    alignItems: "center",
    padding: "10px",
    width: "150px",
    borderRadius: "5px",
    marginTop: "20px",
  },

  textBotao: {
    color: "#E7E6E7",
    fontSize: "18px",
  },

  resultado: {
    fontSize: 18,
    textAlign: "center",
  },

  error: {
    color: "#FF0000",
  }
});
