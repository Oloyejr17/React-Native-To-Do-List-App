import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/Task';

const KEY = 'tasks:v1';

export async function loadTasks(): Promise<Task[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}
export async function saveTasks(tasks: Task[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(tasks));
}