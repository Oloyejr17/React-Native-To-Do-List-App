import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useTasks } from '../state/TaskContext';
import { useThemeContext } from '../state/ThemeContext';

export default function AddTaskScreen({ navigation }: any) {
  const { addTask } = useTasks();
  const { colors } = useThemeContext();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  function onSave() {
    if (!title.trim()) {
      Alert.alert('Title required');
      return;
    }
    addTask({ title, description });
    navigation.goBack();
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TextInput
        placeholder="Task title *"
        value={title}
        onChangeText={setTitle}
        style={[
          styles.input,
          { backgroundColor: colors.inputBg, color: colors.text, borderColor: colors.border },
        ]}
        placeholderTextColor={colors.placeholder}
      />
      <TextInput
        placeholder="Description (optional)"
        value={description}
        onChangeText={setDescription}
        style={[
          styles.input,
          styles.multiline,
          { backgroundColor: colors.inputBg, color: colors.text, borderColor: colors.border },
        ]}
        placeholderTextColor={colors.placeholder}
        multiline
      />
      <Button title="Save Task" onPress={onSave} color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: 12, padding: 16 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
});
