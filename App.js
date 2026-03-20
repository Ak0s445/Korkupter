/*
* File: App.js
* Author: Cipola Ákos
* Copyright: 2026, Cipola Ákos
* Group: Szoft II-N
* Date: 2026-03-20
* Github: https://github.com/Ak0s445/
* Licenc: MIT
*/

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Header from './components/Header';
import Body from './components/Body';
import Footer from './components/Footer';

export default function App() {
  return (
    <View style={styles.container}>
      <Header />
      <Body />
      <Footer />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
  },
});