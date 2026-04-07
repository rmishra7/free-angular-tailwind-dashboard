import { Injectable } from '@angular/core';
import { Task, TaskStatus, INITIAL_TASKS } from '../../pages/kanban/kanban.models';

@Injectable({ providedIn: 'root' })
export class KanbanService {
  private tasks: Task[] = [...INITIAL_TASKS];

  getTasks(): Task[] {
    return [...this.tasks];
  }

  getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasks.filter(t => t.status === status);
  }

  addTask(task: Omit<Task, 'id'>): Task {
    if (!task.title || !task.title.trim()) {
      throw new Error('Task title cannot be empty');
    }

    const newTask: Task = {
      ...task,
      id: this.generateId(),
    };
    this.tasks.push(newTask);
    return { ...newTask };
  }

  updateTask(id: string, changes: Partial<Omit<Task, 'id'>>): Task | null {
    if ('title' in changes && (!changes.title || !changes.title.trim())) {
      throw new Error('Task title cannot be empty');
    }

    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) {
      return null;
    }

    this.tasks[index] = { ...this.tasks[index], ...changes };
    return { ...this.tasks[index] };
  }

  moveTask(id: string, targetStatus: TaskStatus, targetIndex: number): void {
    const taskIndex = this.tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
      return;
    }

    // Remove the task from its current position
    const [task] = this.tasks.splice(taskIndex, 1);
    task.status = targetStatus;

    // Find the position to insert at within the target status group
    const targetGroupTasks = this.tasks.filter(t => t.status === targetStatus);
    const clampedIndex = Math.min(Math.max(0, targetIndex), targetGroupTasks.length);

    if (clampedIndex >= targetGroupTasks.length) {
      // Insert after the last task of the target status, or at end if none exist
      const lastTargetIndex = this.findLastIndexOfStatus(targetStatus);
      this.tasks.splice(lastTargetIndex + 1, 0, task);
    } else {
      // Insert before the task currently at targetIndex in the status group
      const referenceTask = targetGroupTasks[clampedIndex];
      const globalIndex = this.tasks.indexOf(referenceTask);
      this.tasks.splice(globalIndex, 0, task);
    }
  }

  reorderTask(id: string, direction: 'up' | 'down'): void {
    const task = this.tasks.find(t => t.id === id);
    if (!task) {
      return;
    }

    const statusTasks = this.tasks.filter(t => t.status === task.status);
    const indexInGroup = statusTasks.findIndex(t => t.id === id);

    if (direction === 'up' && indexInGroup <= 0) {
      return;
    }
    if (direction === 'down' && indexInGroup >= statusTasks.length - 1) {
      return;
    }

    const swapTarget = direction === 'up'
      ? statusTasks[indexInGroup - 1]
      : statusTasks[indexInGroup + 1];

    // Swap in the main array
    const globalIndexA = this.tasks.indexOf(task);
    const globalIndexB = this.tasks.indexOf(swapTarget);
    this.tasks[globalIndexA] = swapTarget;
    this.tasks[globalIndexB] = task;
  }

  deleteTask(id: string): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  private generateId(): string {
    const maxId = this.tasks.reduce((max, t) => {
      const num = parseInt(t.id, 10);
      return isNaN(num) ? max : Math.max(max, num);
    }, 0);
    return String(maxId + 1);
  }

  private findLastIndexOfStatus(status: TaskStatus): number {
    for (let i = this.tasks.length - 1; i >= 0; i--) {
      if (this.tasks[i].status === status) {
        return i;
      }
    }
    return this.tasks.length - 1;
  }
}
