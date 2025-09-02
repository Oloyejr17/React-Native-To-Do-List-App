import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { Task } from '../components/types/Task';
import { useTasks } from '../../src/components/state/TaskContext';
import { useNavigation } from '@react-navigation/native';
import { useThemeContext } from '../components/state/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function TaskItem({ task }: { task: Task }) {
  const { toggleTask, deleteTask } = useTasks();
  const navigation = useNavigation<any>();
  const { colors } = useThemeContext();

  function confirmDelete() {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteTask(task.id) },
    ]);
  }

  return (
    <View style={[styles.card, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
      <Pressable style={{ flex: 1 }} onPress={() => toggleTask(task.id)}>
        <Text
          style={[
            styles.title,
            { color: colors.text },
            task.completed && styles.completedTitle,
          ]}
        >
          {task.title}
        </Text>
        {!!task.description && (
          <Text style={[styles.description, { color: colors.subtext }]}>
            {task.description}
          </Text>
        )}
      </Pressable>

      {/* Edit button */}
      <Pressable
        style={styles.actionBtn}
        onPress={() => navigation.navigate('EditTask', { taskId: task.id })}
      >
        <Ionicons name="create-outline" size={22} color={colors.text} />
      </Pressable>

      {/* Delete button */}
      <Pressable style={styles.actionBtn} onPress={confirmDelete}>
        <Ionicons name="trash-outline" size={22} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  title: { fontSize: 16, fontWeight: '500' },
  completedTitle: { textDecorationLine: 'line-through', opacity: 0.5 },
  description: { fontSize: 14, marginTop: 4 },
  actionBtn: { marginLeft: 12 },
});
