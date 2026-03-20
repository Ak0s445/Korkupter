/*
* File: Header.js
* Author: Cipola Ákos
* Copyright: 2026, Cipola Ákos
* Group: Szoft II-N
* Date: 2026-03-20
* Github: https://github.com/Ak0s445/
* Licenc: MIT
*/
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Köralapú henger térfogatának kiszámítása
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0F172A',
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  text: {
    color: '#F8FAFC',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  }
})