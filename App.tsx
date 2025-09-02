// App.tsx
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TaskListScreen from './src/components/screens/TaskListScreen';
import AddTaskScreen from './src/components/screens/AddTaskScreen';
import EditTaskScreen from './src/components/screens/EditTaskScreen';
import { TaskProvider } from './src/components/state/TaskContext';
import { ThemeProvider, useThemeContext } from './src/components/state/ThemeContext';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { theme } = useThemeContext();

  return (
    <NavigationContainer theme={theme === 'light' ? DefaultTheme : DarkTheme}>
      <Stack.Navigator>
        <Stack.Screen name="Tasks" component={TaskListScreen} options={{ title: 'My Tasks' }} />
        <Stack.Screen name="AddTask" component={AddTaskScreen} options={{ title: 'Add Task' }} />
        <Stack.Screen name="EditTask" component={EditTaskScreen} options={{ title: 'Edit Task' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <AppNavigator />
      </TaskProvider>
    </ThemeProvider>
  );
}
