import { View, Text, Modal, SafeAreaView, ScrollView, Pressable, TextInput, StyleSheet } from 'react-native'
import React, { useState } from 'react'

const Formulario = ({ modalVisible, setModalVisible,pacientes, setPacientes }) => {
    const [id,setId] = useState('');
    const [paciente, setPaciente] = useState();
    const [propetario, setPropetario] = useState('');
    const [email, setEmail] = useState('');
    const [telefono, setTelefono] = useState('');
    const [fecha, setFecha] = useState('');
    const [sintomas, setSintomas] = useState('');

    const handleGuardar = () => {
      // Validación de campos no vacíos (Agregamos fecha que faltaba)
      if([paciente, propetario, email, telefono, fecha, sintomas].includes('')) {
        return console.error("Ningún campo debe de estar vacío");
      }

      //objeto
      const nuevaCita = {
        id: Date.now().toString(),
        paciente,
        propetario,
        email,
        telefono,
        fecha,
        sintomas
      }

      // guardamos la nueva cita en el arreglo global
      setPacientes([nuevaCita]);
      
 
      console.log('Cita Guardada Exitosamente:', nuevaCita);

      //limpa el formulario despues de guardarlo
      setPaciente('');
      setPropetario('');
      setEmail('');
      setTelefono('');
      setFecha('');
      setSintomas('');
      
      // Cerrar Modal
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
});

export default Formulario