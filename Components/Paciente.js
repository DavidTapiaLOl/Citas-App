import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const Paciente = ({ item, setModalVisible, setModalPaciente, setPaciente }) => {
  
  const handleLongPress = () => {
    setPaciente(item);
    setModalPaciente(true); // Abre modal de ver detalles fijas
  };

  const handleEditar = () => {
    setPaciente(item);       // Guarda el objeto en el estado global
    setModalVisible(true);   // Abre el componente Formulario inteligente
  };

  return (
    <View style={styles.tarjeta}>
      {/* CORRECCIÓN: El Pressable SÓLO envuelve los textos. Así el LongPress no interfiere con los botones */}
      <Pressable onLongPress={handleLongPress}>
        <View>
          <Text style={styles.label}>Paciente:</Text>
          <Text style={styles.texto}>{item.paciente}</Text>
          <Text style={styles.fecha}>{item.fecha}</Text>
        </View>
      </Pressable>
      
      {/* El contenedor de botones queda independiente */}
      <View style={styles.contenedorBotones}>
        <Pressable 
          style={[styles.btn, styles.btnEditar]}
          onPress={handleEditar}
        >
          <Text style={styles.btnTexto}>Editar</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  tarjeta: { 
    backgroundColor: '#FFF', 
    padding: 20, 
    borderBottomWidth: 1, 
    borderBottomColor: '#94A3B8' 
  },
  label: { 
    textTransform: 'uppercase', 
    color: '#374151', 
    fontWeight: '700', 
    marginBottom: 5 
  },
  texto: { 
    color: '#6D28D9', 
    fontSize: 24, 
    fontWeight: '900', 
    marginBottom: 5 
  },
  fecha: { 
    color: '#374151', 
    marginBottom: 15 
  },
  contenedorBotones: { 
    flexDirection: 'row', 
    justifyContent: 'flex-start',
    marginTop: 5 // Espaciado superior para alejarlo del área de texto
  },
  btn: { 
    paddingVertical: 8, 
    paddingHorizontal: 20, 
    borderRadius: 5 
  },
  btnEditar: { 
    backgroundColor: '#F59E0B' 
  },
  btnTexto: { 
    color: '#FFF', 
    fontWeight: '900', 
    textTransform: 'uppercase', 
    fontSize: 12 
  }
});

export default Paciente;