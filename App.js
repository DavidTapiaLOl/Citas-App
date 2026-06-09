import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, Pressable, Modal, TextInput, FlatList } from 'react-native';
import { useState } from 'react';
import Formulario from './Components/Formulario';
import Paciente from './Components/Paciente';
import InformacionPaciente from './Components/InformacionPaciente';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [NombrePaciente, setNombrePaciente] = useState('');
  const [pacientes, setPacientes] = useState([]);
  const [modalPaciente, setModalPaciente] = useState(false);
  const [paciente, setPaciente] = useState({});
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Administrador de citas {' '}
        <Text style={styles.tituloBold}>Veterinaria</Text>
      </Text>

      {/* 1. CORRECCIÓN: Quitamos el cortocircuito && para que el Modal funcione con animaciones nativas */}
      <Formulario
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        pacientes={pacientes}
        setPacientes={setPacientes}
        paciente={paciente}
        setPaciente={setPaciente}
      />

      <Pressable
        onPress={() => setModalVisible(true)}
        style={styles.btnNuevaCita}
      >
        <Text style={styles.btnTextoNuevaCita}>Nueva cita</Text>
      </Pressable>

      {pacientes.length === 0 ? (
        <Text style={styles.noPacientes}>No hay pacientes aún</Text>
      ) : (
        <FlatList
          data={pacientes}
          style={styles.listado}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            return (
              <Paciente
                item={item}
                setModalVisible={setModalVisible}
                setModalPaciente={setModalPaciente}
                setPaciente={setPaciente}
              >
              </Paciente>
            );
          }}
        />
      )}

      <InformacionPaciente
        paciente={paciente}
        modalPaciente={modalPaciente}
        setPaciente={setPaciente}
        setModalPaciente={setModalPaciente}
      />


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F4F6',
    flex: 1
  },
  titulo: {
    textAlign: 'center',
    fontSize: 30,
    color: '#374151',
    fontWeight: '600'
  },
  tituloBold: {
    fontWeight: '900',
    color: '#6D28D9',
  },
  btnNuevaCita: {
    backgroundColor: '#6D28D9',
    padding: 15,
    marginTop: 30,
    marginHorizontal: 20,
    borderRadius: 10
  },
  btnTextoNuevaCita: {
    textAlign: 'center',
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
    textTransform: 'uppercase'
  },
  noPacientes: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '600'
  },
  listado: {
    marginTop: 50,
    marginHorizontal: 30
  }
});
