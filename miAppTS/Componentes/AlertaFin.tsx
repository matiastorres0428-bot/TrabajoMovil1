import React from 'react'
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Alarma from './Alarma'

interface Props {
    visible: boolean
    onClose: () => void
}

/** Muestra un aviso cuando la cuenta regresiva llega a cero. */
export default function AlertaFin({ visible, onClose }: Props) {
    return (
        <>
            <Alarma activa={visible} />
            <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <View style={styles.overlay}>
                <View style={styles.alert}>
                    <Text style={styles.title}>Tiempo terminado</Text>
                    <Text style={styles.message}>El temporizador ha finalizado.</Text>
                    <TouchableOpacity onPress={onClose} style={styles.button}>
                        <Text style={styles.buttonText}>Aceptar</Text>
                    </TouchableOpacity>
                </View>
            </View>
            </Modal>
        </>
    )
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
    },
    alert: {
        width: '80%',
        padding: 24,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    message: {
        marginBottom: 20,
    },
    button: {
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 8,
        backgroundColor: '#222222',
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
})
