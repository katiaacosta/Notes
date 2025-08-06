import { Tag } from './tag.model';

export interface ToDoTask {
  id: number;
  content: string;
  completed: boolean;
  active: boolean;
  tags: Tag[];
}
