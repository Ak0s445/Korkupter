/*
* File: Input.js
* Author: Cipola Ákos
* Copyright: 2026, Cipola Ákos
* Group: Szoft II-N
* Date: 2026-03-20
* Github: https://github.com/Ak0s445/
* Licenc: MIT
*/
import { StyleSheet, Text, TextInput, View } from "react-native"

function Input({ label, value, onChangeText, ...textInputProps }) {
    return(
        <View style={styles.container}>
            <Text style={styles.text}>{label}</Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                {...textInputProps}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        maxWidth: 520,
        alignSelf: 'center',
        marginVertical: 8,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD5E1',
        borderWidth: 1,
        fontSize: 18,
        marginHorizontal: 16,
        marginTop: 6,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    text: {
        fontSize: 18,
        textAlign: 'center',
        color: '#0F172A',
        fontWeight: '600',
    },
})

export default Input