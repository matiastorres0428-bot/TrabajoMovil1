import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import  Timer  from './Componentes/Timer'
import { useEffect, useState } from 'react';
import Header from './Componentes/Header';
import AlertaFin from './Componentes/AlertaFin';

const colores = ['#FDECEC', '#EAF7EE', '#EAF1FF', '#FFF3E0'];

export default function App() {

  // Guarda el tiempo restante en segundos; inicia con 25 minutos.
  const[time, setTime] = useState(25 * 60);

  // Indica qué modalidad está seleccionada en Header.
  const[currentTime, setCurrentTime] = useState<number>(0);

  // Guarda la duración personalizada para poder reiniciarla después.
  const [customHours, setCustomHours] = useState(0);
  const [customMinutes, setCustomMinutes] = useState(25);
  const [customSeconds, setCustomSeconds] = useState(0);

  // Controla si la cuenta regresiva está activa o pausada.
  const [isActive, setIsActive] = useState(false);

  // Controla la alerta que aparece al finalizar cualquier modo.
  const [showAlert, setShowAlert] = useState(false);

  // Crea una cuenta regresiva que actualiza el tiempo una vez por segundo.
  useEffect(() => {
    // No inicia el intervalo si el reloj está pausado o ya terminó.
    if (!isActive || time <= 0) {
      return;
    }

    // Reduce un segundo y detiene el reloj cuando llega a cero.
    const interval = setInterval(() => {
      setTime((currentTime) => {
        if (currentTime <= 1) {
          setIsActive(false);
          setShowAlert(true);
          return 0;
        }
        return currentTime - 1;
      });
    }, 1000);

    // Limpia el intervalo cuando cambia el estado o se desmonta la pantalla.
    return () => clearInterval(interval);
  }, [isActive, time]);

  return (
    <View style={[
      styles.container, 
      {backgroundColor: colores[currentTime] 
      }]}>

      <Text  style={styles.titulo}>POMODORO</Text>
      {/* <view>
        <text>Pomodoro</text>
        <text>Descanso Corto</text>
        <text>Descanso Largo</text>
      </view>*/}

      {/* Permite seleccionar la duración del modo de trabajo o descanso. */}
      <Header
      setTime={setTime}
      currentTime={currentTime}
      setCurrentTime={setCurrentTime}
      customHours={customHours}
      customMinutes={customMinutes}
      customSeconds={customSeconds}
      setCustomHours={setCustomHours}
      setCustomMinutes={setCustomMinutes}
      setCustomSeconds={setCustomSeconds}
      />
      {/* Timer solo muestra el valor; App se encarga de modificarlo. */}
      <Timer time={time}/>
      <View style={styles.controls}>
        {/* Inicia o pausa la cuenta regresiva. */}
        <Button
          title={isActive ? 'Pausar' : 'Iniciar'}
          onPress={() => setIsActive(!isActive)}
          disabled={time === 0}
        />
        {/* Detiene el reloj y restaura la duración del modo seleccionado. */}
        <Button
          title="Reiniciar"
          onPress={() => {
            setIsActive(false);
            setShowAlert(false);
            setTime(currentTime === 0 ? 25 * 60 : currentTime === 1 ? 5 * 60 : currentTime === 2 ? 15 * 60 : customHours * 3600 + customMinutes * 60 + customSeconds);
          }}
        />
      </View>
      <AlertaFin visible={showAlert} onClose={() => setShowAlert(false)} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controls: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 20,
  }

});
