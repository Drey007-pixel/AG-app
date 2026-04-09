import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bem-vindo ao App</Text>
      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.textoBotao}>Ir para Cadastro</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center' },
  titulo: { fontSize:22, marginBottom:20 },
  botao: { backgroundColor:'#007bff', padding:10, borderRadius:5 },
  textoBotao: { color:'#fff' }
});
