import React from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';

// Part 1: Destructure addTask from props
function ToDoForm({ addTask }) {
  // Part 2: useState to manage the input field state
  const [taskText, setTaskText] = React.useState('');

  // Handler for adding task
  const handleAddTask = () => {
    addTask(taskText);
    // Part 4 Enhancement: Clear the input after adding
    setTaskText('');
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Add a new task..."
        placeholderTextColor="#999"
        onChangeText={(text) => setTaskText(text)}
        value={taskText}
      />
      <Button 
        title="Add Task" 
        onPress={handleAddTask}
        color="#007AFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
});

export default ToDoForm;