import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import ToDoList from '../../ToDoList';
import ToDoForm from '../../ToDoForm';

export default function App() {
  const [tasks, setTasks] = useState([
    'Do laundry',
    'Go to gym',
    'Walk dog'
  ]);

  // Part 1 & 3: Implement addTask function
  const addTask = (taskText: string) => {
    // Check if task is not empty
    if (taskText.trim() === '') {
      return;
    }
    
    // Part 4 Enhancement: Check for duplicate tasks
    if (tasks.includes(taskText)) {
      alert('This task already exists!');
      return;
    }
    
    // Add the new task to the tasks array
    setTasks([...tasks, taskText]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>My To-Do List</Text>
        <ToDoList tasks={tasks} />
        <ToDoForm addTask={addTask} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
});