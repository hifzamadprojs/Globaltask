import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './Styles/Homestyle'; 

export default function Home({ navigation }) {
  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.container}>
      <Image
      source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2698/2698194.png' }}
        style={styles.icon}
      />
      <Text style={styles.title}>Weather App</Text>
      <Text style={styles.subtitle}>Get real-time weather updates 🌤️</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Weather')}  
      >
        <Text style={styles.buttonText}>Check Weather</Text>
      </TouchableOpacity>

    </LinearGradient>
  );
}
