import { View, Text, Modal, SafeAreaView, ScrollView, Pressable, TextInput, StyleSheet } from 'react-native'
import React, { useState } from 'react'

const formulario = () => {
    //const [id,setId] = useState('');
    const [paciente, setPaciente] = useState();
  return (
    <Modal>
        <SafeAreaView>
            <ScrollView>
                <Text>Nueva Cita</Text>

                <Pressable>
                    <Text> X Cancelar</Text>
                </Pressable>

                <View>
                    <Text>Nombre del Paciente</Text>
                    <TextInput/>
                </View>

                <Pressable>
                    <Text>Guardar</Text>
                </Pressable>

            </ScrollView>
        </SafeAreaView>
    </Modal>
  )
}



const styles = StyleSheet.create({
campo: {
  marginTop: 10,
  marginHorizontal: 30
},
label: {
  color: '#1a3361',
  marginBottom: 10,
  marginTop:15,
  fontSize:20,
  fontWeight:600
},
input:{
  backgroundColor: '#ffff',
  padding: 15,
  borderRadius: 10
},
formulario: {
  backgroundColor: '#6D28D9',
  flex: 1
}
});

export default formulario