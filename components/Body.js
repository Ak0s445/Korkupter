/*
* File: Body.js
* Author: Cipola Ákos
* Copyright: 2026, Cipola Ákos
* Group: Szoft II-N
* Date: 2026-03-20
* Github: https://github.com/Ak0s445/
* Licenc: MIT
*/

import { StyleSheet, View, Image } from 'react-native'
import Input from './Input'
import React from 'react'
import CustomButton from './CustomButton'
import { useState } from "react"
import { calcVolume } from '../calculation/calculate'

export default function Body() {
  const [radius, setRadius] = useState()
  const [height, setHeight] = useState()
  const [volume, setVolume] = useState()

  function startCalculation(){
    const volume = calcVolume(radius, height)
    setVolume(volume.toFixed(2))
  }

  return (
    <View style={styles.container}>
      <Input 
        label="Sugár"
        value={radius}
        onChangeText={radius => setRadius(radius)}
      />
      <Input 
        label="Magasság"
        value={height}
        onChangeText={height => setHeight(height)}
      />
      <CustomButton 
        title="Számítás"
        onPress={() => startCalculation()}
      />
      <Input 
        label="Térfogat"
        value={volume}
        editable={false}
      />

      <Image
        style={{width: 300, height: 200, alignSelf: 'center'}}
        source={require('../assets/kor_alapu_henger.png')}
      />



    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#F5F7FA',
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'flex-start',
  },

})