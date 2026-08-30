import { View, Text, StyleSheet} from 'react-native'
import React from 'react'

interface props{
    time: number;
}




const Timer = ({ time }: props) => {
  // Convierte los segundos recibidos desde App en horas, minutos y segundos.
    const horas = Math.floor(time / 3600)
    const minutos = Math.floor((time % 3600) / 60)
    const segundos = time % 60

  // Mantiene siempre dos dígitos para mostrar el formato HH:MM:SS.
    const formatoTiempo = `${horas.toString().padStart(2, '0')}:${minutos
      .toString()
      .padStart(2, '0')}:${segundos
      .toString()
      .padStart(2, '0')}`;
  return (
    <View style={estilo.contenedor}>

      <Text style={estilo.time}>{formatoTiempo}</Text>
    </View>
  )
}
const estilo = StyleSheet.create({
  contenedor: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  time: {
    
    fontSize: 64,
    fontWeight: 'bold',
    color: '#222222',
    textAlign: 'center',
  },
});



export default Timer