import { View, Text, Modal, SafeAreaView, ScrollView, Pressable, StyleSheet } from 'react-native'
import React from 'react'

const InformacionPaciente = ({ paciente, setPaciente, setModalPaciente,modalPaciente }) => {

  const handleCerrar = () => {
    setModalPaciente(false); // Cierra la ventana
    setPaciente({});        // Limpia el objeto del paciente (limpieza de campos necesarios)
  }
  return (
    <Modal
      animationType='slide'
      visible={modalPaciente}
    >
      <SafeAreaView style={styles.contenedor}>
        <Text style={styles.titulo}>Información <Text style={styles.tituloBold}>Paciente</Text></Text>

        <Pressable
          style={styles.btnCerrar}
          onPress={handleCerrar}
        >
          <Text style={styles.btnCerrarTexto}>X Cerrar</Text>
        </Pressable>

        <ScrollView style={styles.contenido}>
          <View style={styles.campo}>
            <Text style={styles.label}>Paciente:</Text>
            <Text style={styles.valor}>{paciente.paciente}</Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Propietario:</Text>
            <Text style={styles.valor}>{paciente.propetario}</Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.valor}>{paciente.email}</Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Teléfono:</Text>
            <Text style={styles.valor}>{paciente.telefono}</Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Fecha Alta:</Text>
            <Text style={styles.valor}>{paciente.fecha}</Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Síntomas:</Text>
            <Text style={styles.valor}>{paciente.sintomas}</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  contenedor: { backgroundColor: '#F59E0B', flex: 1 },
  titulo: { fontSize: 30, fontWeight: '600', textAlign: 'center', marginTop: 30, color: '#FFF' },
  tituloBold: { fontWeight: '900' },
  btnCerrar: { marginVertical: 20, backgroundColor: '#E0690B', marginHorizontal: 30, padding: 10, borderRadius: 10 },
  btnCerrarTexto: { color: '#FFF', textAlign: 'center', fontWeight: '900', fontSize: 16, textTransform: 'uppercase' },
  contenido: { backgroundColor: '#FFF', marginHorizontal: 30, borderRadius: 10, padding: 20, marginBottom: 20 },
  campo: { marginBottom: 20 },
  label: { textTransform: 'uppercase', color: '#374151', fontWeight: '700', fontSize: 12, marginBottom: 4 },
  valor: { fontWeight: '700', fontSize: 20, color: '#111827' }
})

export default InformacionPaciente;