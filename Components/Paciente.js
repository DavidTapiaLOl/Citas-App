import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'

const Paciente = ({
    item,
    setModalVisible,
    setModalPaciente
}) => {

  return (
    <Pressable>
        <View style = {Styles.contenedor}>
            <Text style={Styles.label} >Paciente:</Text>
            <Text style = {Styles.texto}>{item.paciente}</Text>
            <Text style = {Styles.fecha}>{item.fecha}</Text>
            <View style = {Styles.contenedorBtn}>
                <Pressable style = {[Styles.btn,Styles.btnEditar]}>
                    <Text style ={Styles.btnText}>Editar</Text>
                </Pressable>
                <Pressable style = {[Styles.btn,Styles.btnEliminar]}>
                    <Text style ={Styles.btnText}>Eliminar</Text>
                </Pressable>
            </View>
        </View>
    </Pressable>
  )
}

const Styles = StyleSheet.create({
    contenedor: {
        backgroundColor: '#fff',
        padding: 20,
        borderBottomColor: '#94a3B8',
        borderBottomWidth: 1,
        borderBottomStartRadius: 20
    },
    label:{
        color: '#374151',
        textTransform: 'uppercase',
        fontWeight: '700',
        marginBottom: 10
    },
    texto:{
        color:'#6D28D9',
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 10
    },
    fecha: {
        color: '#374151'
    },
    btn:{
        paddingVertical: 5,
        paddingHorizontal: 20,
        borderRadius: 5,
    },
    contenedorBtn:{
        flexDirection:'row',
        justifyContent:'space-between',
        marginTop:20
    },
    btnEditar:{
        backgroundColor: '#F59E0B'
    },
    btnEliminar:{
        backgroundColor: '#EF4444'
    },
    btnText:{
        textTransform:'uppercase',
        fontWeight: '700',
        fontSize: 12,
        color:'#ffff'
    }
});

export default Paciente