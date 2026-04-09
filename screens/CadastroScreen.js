import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import Item from '../components/Item';

export default function CadastroScreen() {
  const [nome, setNome] = useState('');
  const [lista, setLista] = useState([]);

  const adicionar = () => {
    if (!nome) {
      Alert.alert('Erro', 'Digite um nome!');
      return;
    }
    setLista([...lista, { id: Date.now().toString(), nome }]);
    setNome('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Digite um item"
        value={nome}
        onChangeText={setNome}
      />

      <TouchableOpacity style={styles.botao} onPress={adicionar}>
        <Text style={styles.textoBotao}>Adicionar</Text>
      </TouchableOpacity>

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Item nome={item.nome} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },
  input: { borderWidth:1, padding:10, marginBottom:10 },
  botao: { backgroundColor:'green', padding:10, alignItems:'center', marginBottom:10 },
  textoBotao: { color:'#fff' }
});
