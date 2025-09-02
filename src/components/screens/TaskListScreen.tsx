import { View, FlatList, Pressable, Text, StyleSheet, TextInput } from 'react-native';
import { useTasks } from '../state/TaskContext';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import TaskItem from '../TaskItem';
import { useState, useCallback } from 'react';
import { useThemeContext } from '../state/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function TaskListScreen({ navigation }: any) {
  const { tasks } = useTasks();
  const { colors, theme, toggleTheme } = useThemeContext();

  const [query, setQuery] = useState('');

  const filteredTasks = tasks.filter(
    t =>
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      (t.description?.toLowerCase().includes(query.toLowerCase()) ?? false)
  );

  // Dynamically adjust header title + toggle button
  useFocusEffect(
    useCallback(() => {
      navigation.setOptions({
        headerStyle: { backgroundColor: colors.background },
        headerTitleStyle: { color: colors.text }, 
        headerRight: () => (
          <Pressable onPress={toggleTheme} style={styles.iconBtn}>
            {theme === 'light' ? (
              <Ionicons name="moon" size={22} color={colors.text} />
            ) : (
              <Ionicons name="sunny" size={22} color={colors.text} />
            )}
          </Pressable>
        ),
      });
    }, [colors, theme, toggleTheme, navigation])
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Search bar */}
      <TextInput
        style={[
          styles.search,
          { backgroundColor: colors.inputBg, color: colors.text },
        ]}
        placeholder="Search tasks..."
        placeholderTextColor={colors.placeholder}
        value={query}
        onChangeText={setQuery}
      />

      {/* Task list */}
      {filteredTasks.length === 0 ? (
        <Text style={[styles.empty, { color: colors.subtext }]}>
          No tasks found.
        </Text>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={t => t.id}
          renderItem={({ item }) => <TaskItem task={item} />}
        />
      )}

      {/* Floating Add button */}
      <Pressable
        onPress={() => navigation.navigate('AddTask')}
        style={[styles.fab, { backgroundColor: colors.primary }]}
      >
        <Text style={styles.fabText}>＋</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  search: { padding: 12, borderRadius: 8, marginBottom: 12 },
  empty: { textAlign: 'center', marginTop: 32, fontSize: 16 },
 fab: {
  position: 'absolute',
  right: 16,
  bottom: 16,
  width: 56,
  height: 56,
  borderRadius: 28,
  backgroundColor: '#1e90ff',
  alignItems: 'center',
  justifyContent: 'center',
  elevation: 6,
},
fabText: { fontSize: 30, color: '#fff', lineHeight: 30 },

});
