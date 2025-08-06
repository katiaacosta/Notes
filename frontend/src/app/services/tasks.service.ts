import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../constants/api';
import { ToDoTask } from '../models/task.model';

@Injectable()
export class TasksService {
  constructor(private http: HttpClient) {}

  getAll(isActive: boolean = true): Observable<ToDoTask[]> {
    return this.http.get<ToDoTask[]>(
      `${API_URL}/tasks/findByStatus?isActive=${isActive}`
    );
  }

  create(data: ToDoTask): Observable<ToDoTask> {
    return this.http.post<ToDoTask>(`${API_URL}/tasks/create`, data);
  }

  update(data: ToDoTask): Observable<ToDoTask> {
    return this.http.put<ToDoTask>(`${API_URL}/tasks/update/${data.id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/tasks/delete/${id}`);
  }

  toggleArchiveState(data: ToDoTask): Observable<ToDoTask> {
    data.active = !data.active;
    return this.update(data);
  }

  toggleCompletedState(data: ToDoTask): Observable<ToDoTask> {
    data.completed = !data.completed;
    return this.update(data);
  }
}
