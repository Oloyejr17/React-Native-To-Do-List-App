import React, { createContext, useContext, useEffect, useState } from 'react';
import { Task } from '../types/Task';
import { loadTasks, saveTasks } from '../storage/tasksStorage';

type TaskContextValue = {
  tasks: Task[];
  addTask: (t: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  editTask: (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => void; // ✅ NEW
};

const TaskContext = createContext<TaskContextValue | null>(null);

export const TaskProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasks().then(setTasks);
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask: TaskContextValue['addTask'] = ({ title, description, dueDate }) => {
    const newTask: Task = {
      id: String(Date.now()),
      title: title.trim(),
      description: description?.trim() || undefined,
      dueDate,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    if (!newTask.title) return; // edge case: empty title
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (id: string) =>
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const deleteTask = (id: string) =>
    setTasks(prev => prev.filter(t => t.id !== id));

  // ✅ NEW editTask function
  const editTask: TaskContextValue['editTask'] = (id, updates) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id
          ? {
              ...t,
              ...updates,
              title: updates.title?.trim() || t.title, // keep trimmed title if provided
              description:
                updates.description?.trim() || t.description, // keep trimmed desc if provided
            }
          : t
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, toggleTask, deleteTask, editTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
};
