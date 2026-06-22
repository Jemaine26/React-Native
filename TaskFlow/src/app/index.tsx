import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

type Task = {
  id: string;
  title: string;
};

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  // CREATE
  const addTask = () => {
    if (!task.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: task,
    };

    setTasks([...tasks, newTask]);
    setTask('');
  };

  // UPDATE
  const updateTask = () => {
    if (!task.trim()) return;

    setTasks(
      tasks.map((item) =>
        item.id === editingId
          ? { ...item, title: task }
          : item
      )
    );

    setEditingId(null);
    setTask('');
  };

  // DELETE
  const deleteTask = (id: string) => {
    Alert.alert(
      'Delete Task',
      'Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: () => {
            setTasks(tasks.filter((item) => item.id !== id));
          },
        },
      ]
    );
  };

  // LOAD DATA
  const editTask = (taskItem: Task) => {
    setTask(taskItem.title);
    setEditingId(taskItem.id);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskFlow CRUD</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter task"
          value={task}
          onChangeText={setTask}
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={editingId ? updateTask : addTask}
        >
          {/* Dito pinalitan ang text ng "+" */}
          <Text style={styles.buttonText}>
            {editingId ? 'Save' : '+'}
          </Text>
        </TouchableOpacity>
      </View>

      {tasks.map((item) => (
        <View key={item.id} style={styles.taskRow}>
          <Text style={styles.taskText}>{item.title}</Text>
          <View style={styles.actions}>
            <TouchableOpacity style={styles.editButton} onPress={() => editTask(item)}>
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={() => deleteTask(item.id)}>
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  inputContainer: { flexDirection: 'row', marginBottom: 20 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  addButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center', // Para centered ang "+"
    borderRadius: 8,
    marginLeft: 10,
    width: 60, // Nilagyan ng width para maging square/button-like
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  taskRow: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 15, marginBottom: 10 },
  taskText: { fontSize: 16, marginBottom: 10 },
  actions: { flexDirection: 'row' },
  editButton: { backgroundColor: 'orange', padding: 10, borderRadius: 6, marginRight: 10 },
  deleteButton: { backgroundColor: 'red', padding: 10, borderRadius: 6 },
});