import { TextInput, Text, View, onChangeText, label } from "react-native";
import { styles } from "./styles";

export function Input({ value, label, onChangeText }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder="0.00"
        placeholderTextColor="#94a3b8"
        value={value}
        onChangeText={onChangeText}
        keyboardType="numeric"
      ></TextInput>
    </View>
  );
}
