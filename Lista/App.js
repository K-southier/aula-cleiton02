import {Button, FlatList, useState } from "react"


export default function App() {
  const [nome, setNome] = useState('');
  const [minhaLista, setMinhaLista] = useState([]);

  function adicionarContato(){
    const novoContato = {
      id:Math.random().toString(),
      nome:nome 
    }
    setMinhaLista([novoContato, ...minhaLista]);
    setNome('')
  }
  return (
    <View style={StyleSheet.container}>
      <FlatList
        data={minhaLista}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <Text>{item.cpf}</Text>}
      />
      <Text>MEUS CONTATOS</Text>
      <TextInput
        placeholder="Digite o seu nome"
        value={nome}
        onChangeText={setNome}
      />
      <Button
      title='Adicionar'
      onPress={adicionarContato}
      />
    </View>
  )
}
