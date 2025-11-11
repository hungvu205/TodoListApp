import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { MaterialIcons } from '@expo/vector-icons';

let taskId = 0;

const TodoListApp = () => {
  const [taskText, setTaskText] = useState('');
  const [todos, setTodos] = useState([]);

  

  const handleAddTodo = () => {
    if (taskText.trim().length === 0) {
      Alert.alert('Lỗi', 'Vui lòng nhập nội dung công việc.');
      return;
    }

    const newTodo = {
      id: taskId++,
      text: taskText.trim(),
      isCompleted: false, 

    setTodos([newTodo, ...todos]); 
    setTaskText(''); 
    Keyboard.dismiss(); 
  };

  
  const handleToggleComplete = (id) => {
    const updatedTodos = todos.map(todo => {
      if (todo.id === id) {
       
        return { ...todo, isCompleted: !todo.isCompleted };
      }
      return todo;
    });
    setTodos(updatedTodos);
  };
  
  
  const handleDeleteTodo = (id) => {
    const newTodos = todos.filter(todo => todo.id !== id);
    setTodos(newTodos); 
  };
  
  
  const confirmDelete = (id) => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa công việc này?',
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Xóa', onPress: () => handleDeleteTodo(id), style: 'destructive' },
      ],
    );
  };

  // --- FLATLIST RENDER ITEM ---
  
  const renderTodoItem = ({ item }) => (
    <TouchableOpacity
      style={styles.todoItem}
      onLongPress={() => confirmDelete(item.id)} 
      activeOpacity={0.8}
    >
      {/* Nút Dấu Tích (Checkbox) */}
      <TouchableOpacity 
        style={styles.checkbox}
        onPress={() => handleToggleComplete(item.id)} 
      >
        <MaterialIcons 
          name={item.isCompleted ? "check-box" : "check-box-outline-blank"} 
          size={24} 
          color={item.isCompleted ? "#4CAF50" : "#999"} 
        />
      </TouchableOpacity>

      {/* Nội dung công việc */}
      <Text 
        style={[
          styles.todoText, 
          item.isCompleted && styles.completedText 
      >
        {item.text}
      </Text>
      
      {/* Nút Xóa (Dấu X) */}
      <TouchableOpacity 
        style={styles.deleteButton}
        onPress={() => confirmDelete(item.id)} 
      >
        <MaterialIcons name="close" size={20} color="#fff" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  // --- GIAO DIỆN CHÍNH ---

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Danh Sách Công Việc</Text>

      {/* Khối Nhập liệu */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc mới..."
          value={taskText}
          onChangeText={setTaskText}
          onSubmitEditing={handleAddTodo}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddTodo}>
          <Text style={styles.addButtonText}>Thêm</Text>
        </TouchableOpacity>
      </View>

      {/* Danh sách Công việc */}
      <FlatList
        data={todos}
        renderItem={renderTodoItem}
        keyExtractor={item => item.id.toString()}
        style={styles.list}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>Chưa có công việc nào. Hãy thêm mới!</Text>
        )}
      />
    </View>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    borderRadius: 10,
    marginLeft: 10,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#2196F3',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  checkbox: {
    paddingRight: 10,
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  completedText: {
    textDecorationLine: 'line-through', 
    color: '#999', 
  },
  deleteButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f44336',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 15,
  },
  deleteText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#999',
  }
});

export default TodoListApp;