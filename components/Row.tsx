import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Task } from "../types/Task"

type RowProps = {
    item: Task
    toggleTodo: (id: string) => void
    removeTodo: (id: string) => void
}

export default function Row({ item, toggleTodo, removeTodo }: RowProps) {
    return (
        <View style={styles.row}>
            <TouchableOpacity
                style={styles.todoItem}
                onPress={() => toggleTodo(item.id)}>
                <Text style={[
                    styles.todoText,
                    item.completed && styles.completedText
                ]}>
                    {item.text}
                </Text>
            </TouchableOpacity>
            <Button
                title='Delete'
                color="red"
                onPress={() => removeTodo(item.id)}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    todoItem: {
        flex: 1,
        backgroundColor: '#f9f9f9',
        borderBottomWidth: 1,
        borderColor: '#eee',
        padding: 16,
    },
    todoText: {
        flex: 1,
        color: 'black'
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: 'grey'
    }
})