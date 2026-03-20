/*
* File: Footer.js
* Author: Cipola Ákos
* Copyright: 2026, Cipola Ákos
* Group: Szoft II-N
* Date: 2026-03-20
* Github: https://github.com/Ak0s445/
* Licenc: MIT
*/
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Footer() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Cipola Ákos, II-N, 2026-03-20
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#0F172A',
    width: '100%',
  },
  text: {
    fontSize: 16,
    color: '#CBD5E1',
    textAlign: 'center',
  }
})