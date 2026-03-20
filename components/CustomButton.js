/*
* File: CustomButton.js
* Author: Cipola Ákos
* Copyright: 2026, Cipola Ákos
* Group: Szoft II-N
* Date: 2026-03-20
* Github: https://github.com/Ak0s445/
* Licenc: MIT
*/
import { StyleSheet, Text, TouchableOpacity } from "react-native"

function CustomButton({title, onPress}) {
    return(
        <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#2563EB',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        marginHorizontal: 16,
        marginVertical: 12,
        boxShadow: '0px 10px 24px rgba(15, 23, 42, 0.18)'
    },
    text: {
        fontSize: 20,
        textAlign: 'center',
        color: '#F8FAFC',
        fontWeight: '700',
    },
})

export default CustomButton