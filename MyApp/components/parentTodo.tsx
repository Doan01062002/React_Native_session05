import React from "react";
import {
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TodoList from "@/components/todoList";

interface Todo {
  id: number;
  text: string;
}

export default function ParentTodo() {
  const [todos, setTodos] = React.useState<Todo[]>([]);
  const [newTodo, setNewTodo] = React.useState<string>("");

  const addTodo = () => {
    if (newTodo.trim().length > 0) {
      setTodos([...todos, { id: Math.random(), text: newTodo }]);
      setNewTodo("");
    } else {
      Alert.alert("Lỗi", "Ghi chú không được để trống");
    }
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <SafeAreaView>
      <ScrollView style={styles.scrollView}>
        <View style={styles.container}>
          <Text style={styles.title}>Bài 6 - Todo List</Text>

          <View style={styles.navBar}>
            <TextInput
              onChangeText={setNewTodo}
              value={newTodo}
              style={styles.inputText}
              placeholder="Nhập ghi chú mới"
            />
            <Button
              title="Thêm"
              onPress={() => {
                addTodo();
              }}
            />
          </View>
        </View>
        <TodoList todos={todos} deleteTodo={deleteTodo}></TodoList>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  container: {
    flex: 1,
    backgroundColor: "#f0e9e9ff",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333333",
  },
  navBar: {
    flexDirection: "row",
    gap: 5,
    padding: 10,
    backgroundColor: "white",
    borderRadius: 8,
    marginBottom: 16,
  },
  inputText: {
    borderWidth: 1,
    borderColor: "#ccc",
    flex: 1,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
});
