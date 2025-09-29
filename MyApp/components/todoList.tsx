import React from "react";
import {
  Button,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface Todo {
  id: number;
  text: string;
}

export default function todoList({
  todos,
  deleteTodo,
}: {
  todos: Todo[];
  deleteTodo: (id: number) => void;
}) {
  return (
    <View>
      {todos.map((todo: Todo) => (
        <View key={todo.id} style={styles.noteTask}>
          <Text style={styles.todoText}>{todo.text}</Text>
          <Button
            color={"red"}
            title="Xóa"
            onPress={() => {
              deleteTodo(todo.id);
            }}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  noteTask: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    backgroundColor: "#fff",
    marginBottom: 8,
    marginHorizontal: 4,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
});
