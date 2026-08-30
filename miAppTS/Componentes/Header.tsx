import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'

// Modos con duraciones predefinidas: 25, 5 y 15 minutos.
const opciones = ['pomodoro', 'descanso corto', 'descanso largo']

/** Propiedades necesarias para controlar el temporizador desde App. */
interface Props {
    setTime: React.Dispatch<React.SetStateAction<number>>
    currentTime: number
    setCurrentTime: React.Dispatch<React.SetStateAction<number>>
    customHours: number
    customMinutes: number
    customSeconds: number
    setCustomHours: React.Dispatch<React.SetStateAction<number>>
    setCustomMinutes: React.Dispatch<React.SetStateAction<number>>
    setCustomSeconds: React.Dispatch<React.SetStateAction<number>>
}

/** Selector de modo y formulario para configurar una duración personalizada. */
export default function Header({
    setTime,
    currentTime,
    setCurrentTime,
    customHours,
    customMinutes,
    customSeconds,
    setCustomHours,
    setCustomMinutes,
    setCustomSeconds,
}: Props) {
    const [customHoursInput, setCustomHoursInput] = React.useState(customHours.toString())
    const [customMinutesInput, setCustomMinutesInput] = React.useState(customMinutes.toString())
    const [customSecondsInput, setCustomSecondsInput] = React.useState(customSeconds.toString())

    /** Selecciona un modo predefinido y actualiza el temporizador. */
    function handlePress(index: number): void {
        const newTime = index === 0 ? 25 : index === 1 ? 5 : 15
        setCurrentTime(index)
        setTime(newTime * 60)
    }

    /** Convierte los campos personalizados a segundos y los aplica si son válidos. */
    function applyCustomTime(): void {
        const hours = Number(customHoursInput) || 0
        const minutes = Number(customMinutesInput) || 0
        const seconds = Number(customSecondsInput) || 0
        const totalSeconds = hours * 3600 + minutes * 60 + seconds

        if (totalSeconds > 0) {
            setCustomHours(hours)
            setCustomMinutes(minutes)
            setCustomSeconds(seconds)
            setTime(totalSeconds)
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.buttonsContainer}>
                <TouchableOpacity
                    onPress={() => handlePress(0)}
                    style={[styles.itemStyle, currentTime !== 0 && { borderColor: 'transparent' }]}
                >
                    <Text style={styles.text}>Pomodoro</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => handlePress(1)}
                    style={[styles.itemStyle, currentTime !== 1 && { borderColor: 'transparent' }]}
                >
                    <Text style={styles.text}>Descanso corto</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => handlePress(2)}
                    style={[styles.itemStyle, currentTime !== 2 && { borderColor: 'transparent' }]}
                >
                    <Text style={styles.text}>Descanso largo</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    // Solo muestra los campos de horas, minutos y segundos.
                    onPress={() => setCurrentTime(3)}
                    style={[
                        styles.itemStyle,
                        currentTime !== 3 && { borderColor: 'transparent' },
                    ]}
                >
                    <Text style={styles.text}>Personalizado</Text>
                </TouchableOpacity>
            </View>
            {currentTime === 3 && (
                <View style={styles.customControls}>
                    {/* La duración personalizada se introduce por separado. */}
                    <View style={styles.inputsContainer}>
                        <TextInput
                            value={customHoursInput}
                            onChangeText={setCustomHoursInput}
                            keyboardType="numeric"
                            placeholder="Horas"
                            style={styles.input}
                        />
                        <TextInput
                            value={customMinutesInput}
                            onChangeText={setCustomMinutesInput}
                            keyboardType="numeric"
                            placeholder="Minutos"
                            style={styles.input}
                        />
                        <TextInput
                            value={customSecondsInput}
                            onChangeText={setCustomSecondsInput}
                            keyboardType="numeric"
                            placeholder="Segundos"
                            style={styles.input}
                        />
                    </View>
                    {/* Aplica la duración escrita en los campos. */}
                    <TouchableOpacity onPress={applyCustomTime} style={styles.applyButton}>
                        <Text style={styles.applyText}>Aplicar</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    buttonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    itemStyle: {
        borderWidth: 2,
        padding: 8,
        flex: 1,
        marginHorizontal: 2,
        borderRadius: 10,
        alignItems: 'center',
        borderColor: '#FFFFFF',
    },
    text: {
        fontWeight: 'bold',
        fontSize: 12,
        textAlign: 'center',
    },
    customControls: {
        alignItems: 'center',
        marginTop: 10,
        width: '100%',
    },
    inputsContainer: {
        flexDirection: 'row',
        gap: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: '#CBD5E1',
        backgroundColor: '#FFFFFF',
        padding: 8,
        width: 85,
        textAlign: 'center',
        borderRadius: 8,
    },
    applyButton: {
        backgroundColor: '#FFFFFF',
        padding: 8,
        marginTop: 6,
        borderRadius: 8,
    },
    applyText: {
        fontWeight: 'bold',
    },
})