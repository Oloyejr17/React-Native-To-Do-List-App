export type Task = {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string; // ISO date (bonus)
  createdAt: string;
};