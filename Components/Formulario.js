import { View, Text, Modal, SafeAreaView, ScrollView, Pressable, TextInput, StyleSheet } from 'react-native'
import React, { useState, useRef } from 'react'
import { DatePicker } from "@s77rt/react-native-date-picker";
/**
 * @typedef {import("@s77rt/react-native-date-picker").DatePickerHandle} DatePickerHandle
 */


const Formulario = ({ modalVisible, setModalVisible, pacientes, setPacientes }) => {
  const [id, setId] = useState('');
  const [paciente, setPaciente] = useState(''); // Añadí '' aquí para evitar 'undefined'
  const [propetario, setPropetario] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [sintomas, setSintomas] = useState('');
  const datePicker = useRef(null);
  
  // ASEGÚRATE DE QUE ESTA LÍNEA QUEDE ASÍ, SIN 'null' ADENTRO
  const [selectedDate, setSelectedDate] = useState(new Date()); 

  const manejarFecha = (fechaSeleccionada) => {
    if (fechaSeleccionada instanceof Date && !isNaN(fechaSeleccionada)) {
      setSelectedDate(fechaSeleccionada);
      setFecha(fechaSeleccionada.toLocaleDateString()); // Paréntesis correctos ()
    } else {
      // Si el componente devuelve un string, lo convertimos a objeto Date primero
      const nuevaFecha = new Date(fechaSeleccionada);
      setSelectedDate(nuevaFecha);
      setFecha(nuevaFecha.toLocaleDateString());
    }
  }
  const handleGuardar = () => {
  if ([paciente, propetario, email, telefono, fecha, sintomas].includes('')) {
    return console.error("Ningún campo debe de estar vacío");
  }

  const nuevaCita = {
    id: Date.now().toString(),
    paciente,
    propetario,
    email,
    telefono,
    fecha,
    sintomas
  }

  setPacientes([...pacientes, nuevaCita]); // Tip extra: Usa el spread operator para no borrar los pacientes anteriores

  console.log('Cita Guardada Exitosamente:', nuevaCita);

  // Limpiar el formulario
  setPaciente('');
  setPropetario('');
  setEmail('');
  setTelefono('');
  setFecha('');
  setSintomas('');
  setSelectedDate(new Date()); // <--- Reinicia a la fecha de hoy, evita dejarlo vacío o en null

  setModalVisible(false);
}

  return (
    <Modal
      animationType='slide'
      visible={modalVisible}
    >
      <SafeAreaView style={styles.formulario}>
        <ScrollView>

          <Text style={styles.titulo}>
            Nueva <Text style={styles.tituloBold}>Cita</Text>
          </Text>

          <Pressable
            style={styles.btnCancelar}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.btnCancelarTexto}>X Cancelar</Text>
          </Pressable>

          {/* 1. Nombre del Paciente */}
          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Paciente</Text>
            <TextInput
              style={styles.input}
              placeholder='Nombre Paciente'
              placeholderTextColor={'#666'}
              value={paciente}
              onChangeText={setPaciente}
              maxLength={40}
            />
          </View>

          {/* 2. Nombre del Propietario */}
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

          {/* 3. Email del Propietario */}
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

          {/* 4. Teléfono del Propietario */}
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

          {/* 5. Fecha Alta (Temporalmente como texto plano) */}
          <View style={styles.campo}>
            <Text style={styles.label}>Fecha</Text>
            <TextInput
              style={styles.input}
              placeholder='Ej. 25 de Octubre 2026'
              placeholderTextColor={'#666'}
              value={fecha}
              onChangeText={setFecha}
            />
          </View>


          <Text>
  Fecha Alta: {selectedDate && typeof selectedDate.toLocaleDateString === 'function' 
    ? selectedDate.toLocaleDateString() 
    : ''}
</Text>
          <View>
            <Pressable
              style={styles.inputPicker}
              onPress={() => datePicker.current?.showPicker()}
            >
              <Text
                style={[
                  styles.inputText,
                  !selectedDate && styles.placeholderText, // Aplica color gris si no hay fecha
                ]}
              >
                {selectedDate
                  ? selectedDate.toLocaleString([], {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Selecciona Fecha y Hora..."}
              </Text>
              <Text style={styles.iconoCalendario}>📅</Text>
            </Pressable>
            <DatePicker
              ref={datePicker}
              type="date"
              value={selectedDate}
              onChange={manejarFecha}
            />
          </View>

          {/* 6. Síntomas */}
          <View style={styles.campo}>
            <Text style={styles.label}>Síntomas</Text>
            <TextInput
              style={[styles.input, styles.sintomasInput]}
              placeholder='Describe los síntomas del paciente'
              placeholderTextColor={'#666'}
              value={sintomas}
              onChangeText={setSintomas}
              multiline={true}
              numberOfLines={4}
            />
          </View>

          {/* Botón Guardar Cita */}
          <Pressable
            style={styles.btnNuevaCita}
            onPress={handleGuardar}
          >
            <Text style={styles.btnNuevaCitaTexto}>Guardar Cita</Text>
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