import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';
import { useTasks } from '../state/TaskContext';
import { useThemeContext } from '../state/ThemeContext';

export default function EditTaskScreen({ route, navigation }: any) {
  const { taskId } = route.params;
  const { tasks, editTask } = useTasks();
  const { colors } = useThemeContext();

  const task = tasks.find(t => t.id === taskId);

  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');

  useEffect(() => {
    if (!task) {
      Alert.alert('Task not found');
      navigation.goBack();
    }
  }, [task]);

  function onSave() {
    if (!title.trim()) {
      Alert.alert('Title required');
      return;
    }
    editTask(taskId, { title: title.trim(), description: description.trim() });
    navigation.goBack();
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Task title"
        style={[
          styles.input,
          { backgroundColor: colors.inputBg, color: colors.text, borderColor: colors.border },
        ]}
        placeholderTextColor={colors.placeholder}
      />
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Description"
        style={[
          styles.input,
          styles.multiline,
          { backgroundColor: colors.inputBg, color: colors.text, borderColor: colors.border },
        ]}
        placeholderTextColor={colors.placeholder}
        multiline
      />
      <Button title="Save Changes" onPress={onSave} color={colors.primary} />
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
