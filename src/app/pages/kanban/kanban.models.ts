export type TaskStatus = 'todo' | 'in-progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
}

export const COLUMN_CONFIG: { name: string; status: TaskStatus }[] = [
  { name: 'To Do', status: 'todo' },
  { name: 'In Progress', status: 'in-progress' },
  { name: 'Done', status: 'done' },
];

export const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Research competitors', description: 'Analyze top 5 competitor dashboards', priority: 'high', status: 'todo' },
  { id: '2', title: 'Design wireframes', description: 'Create low-fidelity wireframes for review', priority: 'medium', status: 'todo' },
  { id: '3', title: 'Set up CI/CD', description: 'Configure GitHub Actions pipeline', priority: 'high', status: 'in-progress' },
  { id: '4', title: 'Write unit tests', description: 'Cover core service methods', priority: 'medium', status: 'in-progress' },
  { id: '5', title: 'Deploy staging', description: 'Push to staging environment', priority: 'low', status: 'done' },
];
