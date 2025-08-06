import { Injectable } from '@angular/core';
import { Tag } from '../models/tag.model';
import { Observable, of, delay, tap, timer, map } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { API_URL } from '../constants/api';

@Injectable()
export class TagsService {  
  constructor(private http: HttpClient) {}

  getAll(): Observable<Tag[]> {
    return this.http.get<Tag[]>(`${API_URL}/tags/all`);
  }

  create(data: Tag): Observable<Tag> {
    return this.http.post<Tag>(`${API_URL}/tags/create`, data);
  }

  update(data: Tag): Observable<Tag> {
    return this.http.put<Tag>(`${API_URL}/tags/update/${data.id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/tags/delete/${id}`);
  }
    
}

