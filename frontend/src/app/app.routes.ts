import { Routes } from '@angular/router';
import { TagsComponent } from './modules/tags/tags.component';
import { TasksComponent } from './modules/tasks/tasks.component';

export const routes: Routes = [
  { path: 'tags', component: TagsComponent },
  {
    path: 'tasks',
    component: TasksComponent,
    data: { areTasksActive: true },
  },
  {
    path: 'archived-tasks',
    component: TasksComponent,
  },
  { path: '**', redirectTo: '/tasks', pathMatch: 'full' },
];
