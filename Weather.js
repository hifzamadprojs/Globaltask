import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import globalStyles from './Styles/GlobalStyles';
import styles from './Styles/Weatherstyle';

export default function Weather({ navigation }) {
  const city = "Islamabad";
  const temp = "29°C";
  const condition = "Sunny";

  return (
    <View style={[globalStyles.background, styles.container]}>

      <Text style={globalStyles.titleText}>☀️ Today's Weather</Text>

      <View style={styles.card}>
        <Text style={styles.city}>📍 City: {city}</Text>
        <Text style={styles.info}>🌡️ Temp: {temp}</Text>
        <Text style={styles.info}>🌤️ Condition: {condition}</Text>
      </View>

      <TouchableOpacity
        style={globalStyles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={globalStyles.buttonText}>← Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}
