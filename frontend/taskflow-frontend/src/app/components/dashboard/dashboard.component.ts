import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { TaskService } from '../../services/task.service';
import { Task, CreateTaskRequest } from '../../models/task.model';
import { User } from '../../models/auth.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  user: User | null = null;
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  taskForm: FormGroup;
  isLoading = false;
  currentFilter = 'todas';

  constructor(
    private authService: AuthService,
    private taskService: TaskService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required]],
      priority: ['media', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.authService.user$.subscribe(user => this.user = user);
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading = true;
    this.taskService.getTasks().subscribe({
      next: (response) => {
        this.tasks = response.tasks || [];
        this.filterTasks();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  createTask(): void {
    if (this.taskForm.valid) {
      const taskData: CreateTaskRequest = this.taskForm.value;
      
      this.taskService.createTask(taskData).subscribe({
        next: () => {
          this.taskForm.reset({ priority: 'media' });
          this.loadTasks();
        },
        error: (error) => {
          console.error('Error creating task:', error);
        }
      });
    }
  }

  updateTaskStatus(task: Task, status: string): void {
    this.taskService.updateTaskStatus(task.id, status).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (error) => {
        console.error('Error updating task:', error);
      }
    });
  }

  deleteTask(taskId: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      this.taskService.deleteTask(taskId).subscribe({
        next: () => {
          this.loadTasks();
        },
        error: (error) => {
          console.error('Error deleting task:', error);
        }
      });
    }
  }

  filterTasks(status?: string): void {
    this.currentFilter = status || 'todas';
    if (status && status !== 'todas') {
      this.filteredTasks = this.tasks.filter(task => task.status === status);
    } else {
      this.filteredTasks = this.tasks;
    }
  }

  getTasksByStatus(status: string): Task[] {
    return this.tasks.filter(task => task.status === status);
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority}`;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
