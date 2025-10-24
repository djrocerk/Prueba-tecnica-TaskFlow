export interface Task {
  id: number;
  title: string;
  description: string;
  priority: 'alta' | 'media' | 'baja';
  status: 'por_hacer' | 'en_progreso' | 'completada';
  user_id: number;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  priority: 'alta' | 'media' | 'baja';
}

export interface TaskResponse {
  message: string;
  task?: Task;
  tasks?: Task[];
}