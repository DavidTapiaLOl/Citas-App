import { View, Text, Modal, SafeAreaView, ScrollView, Pressable, TextInput, StyleSheet } from 'react-native'
import React, { useState, useRef, useEffect } from 'react' // Importamos useEffect
import { DatePicker } from "@s77rt/react-native-date-picker";

const Formulario = ({ modalVisible, setModalVisible, pacientes, setPacientes, paciente, setPaciente }) => {
  const [id, setId] = useState('');
  const [nombrePaciente, setNombrePaciente] = useState('');
  const [propetario, setPropetario] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState(new Date().toLocaleDateString());
  const [sintomas, setSintomas] = useState('');
  const datePicker = useRef(null);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // DETECCIÓN: Rellenar el formulario si el objeto 'paciente' enviado desde App.js tiene un ID válido
  useEffect(() => {
    if (paciente?.id) {
      setId(paciente.id);
      setNombrePaciente(paciente.paciente); // Ajustado al nombre de tu propiedad
      setPropetario(paciente.propetario);
      setEmail(paciente.email);
      setTelefono(paciente.telefono);
      setFecha(paciente.fecha);
      setSintomas(paciente.sintomas);
      
      // Intentar reconstruir el objeto Date si la fecha es válida
      const fechaParseada = new Date(paciente.fecha);
      if (!isNaN(fechaParseada)) setSelectedDate(fechaParseada);
    }
  }, [paciente, modalVisible]); // Se ejecuta cada vez que el paciente cambia o el modal se abre

  const manejarFecha = (fechaSeleccionada) => {
    const nuevaFecha = new Date(fechaSeleccionada);
    setSelectedDate(nuevaFecha);
    setFecha(nuevaFecha.toLocaleDateString());
  }

  // Limpieza absoluta del formulario
  const cerrarYLimpiarFormulario = () => {
    setPaciente({}); // MUY IMPORTANTE: Limpiar el paciente global para salir del modo edición
    setId('');
    setNombrePaciente('');
    setPropetario('');
    setEmail('');
    setTelefono('');
    setSintomas('');
    const hoy = new Date();
    setSelectedDate(hoy);
    setFecha(hoy.toLocaleDateString());
    setModalVisible(false);
  }

  const handleGuardar = () => {
    if ([nombrePaciente, propetario, email, telefono, fecha, sintomas].includes('')) {
      return console.error("Ningún campo debe de estar vacío");
    }

    // Estructura de la cita actual editada o nueva
    const citaActualizada = {
      id: id || Date.now().toString(), // Si ya hay ID conserva el existente, si no genera uno nuevo
      paciente: nombrePaciente,
      propetario,
      email,
      telefono,
      fecha,
      sintomas
    }

    // ACTUALIZACIÓN DEPENDIENTE DEL ID
    if (id) {
      // Si SÍ hay ID: Recorrer, localizar y reemplazar el registro que coincida
      const pacientesActualizados = pacientes.map(pacienteState => 
        pacienteState.id === id ? citaActualizada : pacienteState
      );
      setPacientes(pacientesActualizados);
      console.log('Cita Editada Exitosamente:', citaActualizada);
    } else {
      // Si NO hay ID: Genera un registro nuevo insertándose al arreglo
      setPacientes([...pacientes, citaActualizada]);
      console.log('Cita Creada Exitosamente:', citaActualizada);
    }

    cerrarYLimpiarFormulario();
  }

  return (
    <Modal animationType='slide' visible={modalVisible}>
      <SafeAreaView style={styles.formulario}>
        <ScrollView>

          {/* CAMBIO DINÁMICO DE INTERFAZ EN EL TÍTULO */}
          <Text style={styles.titulo}>
            {id ? 'Editar' : 'Nueva'} <Text style={styles.tituloBold}>Cita</Text>
          </Text>

          <Pressable style={styles.btnCancelar} onPress={cerrarYLimpiarFormulario}>
            <Text style={styles.btnCancelarTexto}>X Cancelar</Text>
          </Pressable>

          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Paciente</Text>
            <TextInput
              style={styles.input}
              placeholder='Nombre Paciente'
              placeholderTextColor={'#666'}
              value={nombrePaciente}
              onChangeText={setNombrePaciente}
              maxLength={40}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Propietario</Text>
            <TextInput
              style={styles.input}
              placeholder='Nombre Propietario'
              placeholderTextColor={'#666'}
              value={propetario}
              onChangeText={setPropetario}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder='Email Dueño'
              placeholderTextColor={'#666'}
              keyboardType='email-address'
              autoCapitalize='none'
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Teléfono</Text>
            <TextInput
              style={styles.input}
              placeholder='Teléfono Dueño'
              placeholderTextColor={'#666'}
              keyboardType='phone-pad'
              value={telefono}
              onChangeText={setTelefono}
              maxLength={10}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Fecha Alta</Text>
            <Pressable style={styles.inputPicker} onPress={() => datePicker.current?.showPicker()}>
              <Text style={styles.inputText}>{fecha}</Text>
              <Text style={styles.iconoCalendario}>📅</Text>
            </Pressable>
            <DatePicker ref={datePicker} type="date" value={selectedDate} onChange={manejarFecha} />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Síntomas</Text>
            <TextInput
              style={[styles.input, styles.sintomasInput]}
              placeholder='Describe los síntomas'
              placeholderTextColor={'#666'}
              value={sintomas}
              onChangeText={setSintomas}
              multiline={true}
              numberOfLines={4}
            />
          </View>

          {/* CAMBIO DINÁMICO DE INTERFAZ EN EL BOTÓN */}
          <Pressable style={styles.btnNuevaCita} onPress={handleGuardar}>
            <Text style={styles.btnNuevaCitaTexto}>
              {id ? 'Editar Paciente' : 'Guardar Cita'}
            </Text>
          </Pressable>

        </ScrollView>
      </SafeAreaView>
    </Modal>
  )
}



const styles = StyleSheet.create({
  titulo: {
    fontSize: 30,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 30,
    color: "#FFF",
  },
  tituloBold: {
    fontWeight: "900",
  },

  campo: {
    marginTop: 10,
    marginHorizontal: 30,
  },
  label: {
    color: "#FFF",
    marginBottom: 10,
    marginTop: 15,
    fontSize: 20,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
  },
  formulario: {
    backgroundColor: "#6D28D9",
    flex: 1,
  },
  btnCancelar: {
    marginVertical: 30,
    backgroundColor: "#5827A4",
    marginHorizontal: 30,
    padding: 15,
    borderRadius: 10,
  },
  btnCancelarTexto: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    textTransform: "uppercase",
  },
  btnNuevaCita: {
    marginVertical: 50,
    backgroundColor: "#F59E0B",
    paddingVertical: 15,
    marginHorizontal: 30,
    borderRadius: 10,
  },
  btnNuevaCitaTexto: {
    color: "#5827A4",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    textTransform: "uppercase",
  },
  inputPicker: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputText: {
    fontSize: 16,
    color: "#000",
  },
  placeholderText: {
    color: "#666",
  },
  iconoCalendario: {
    fontSize: 18,
  },
});

export default Formulario