import { StatusBar } from 'expo-status-bar';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Row from './components/Row';
import { Task } from './types/Task';
import { useTodos } from './hooks/useTodos';

export default function App() {
  const { todos, input, setInput, addTodo, removeTodo, toggleTodo } = useTodos()

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Todo list</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          placeholder='Add new task'
          onChangeText={setInput}
        />
        <Button
          title="Save"
          onPress={addTodo}
        />
      </View>
      <FlatList<Task>
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Row
            item={item}
            toggleTodo={toggleTodo}
            removeTodo={removeTodo}
          />
        )}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 8,
    marginRight: 8,
  }
})