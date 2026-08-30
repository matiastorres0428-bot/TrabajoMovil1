import React from 'react'
import { Vibration } from 'react-native'
import { useAudioPlayer } from 'expo-audio'

const sonidoAlarma = require('../assets/alarma.mp3')

interface Props {
    activa: boolean
}

/** Controla la vibración de la alarma mientras el temporizador ha terminado. */
export default function Alarma({ activa }: Props) {
    const player = useAudioPlayer(sonidoAlarma)

    React.useEffect(() => {
        if (!activa) {
            return
        }

        player.loop = true
        player.play()
        Vibration.vibrate(500)

        return () => {
            player.pause()
            player.seekTo(0)
            Vibration.cancel()
        }
    }, [activa, player])

    return null
}
