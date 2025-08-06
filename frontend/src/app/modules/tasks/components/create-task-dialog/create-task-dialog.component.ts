import { Component, Inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { finalize, Observable } from 'rxjs';
import { Tag } from '../../../../models/tag.model';
import { ToDoTask } from '../../../../models/task.model';
import { CommonService } from '../../../../services/common.service';
import { TagsService } from '../../../../services/tags.service';
import { TasksService } from '../../../../services/tasks.service';
import { SharedModule } from '../../../../shared/shared.module';

export interface CreateEditTaskDialogData {
  edit: boolean;
  task?: ToDoTask;
}

@Component({
  selector: 'app-create-task-dialog',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './create-task-dialog.component.html',
  styleUrl: './create-task-dialog.component.css',
  providers: [TasksService, TagsService],
})
export class CreateEditTaskDialogComponent {
  allTags: Tag[] = [];

  constructor(
    private dialogRef: MatDialogRef<CreateEditTaskDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: CreateEditTaskDialogData,
    private formBuilder: FormBuilder,
    private commonService: CommonService,
    private tasksService: TasksService,
    private tagsService: TagsService
  ) {}

  newTaskForm: FormGroup = this.formBuilder.group({
    content: ['', Validators.required],
    tags: new FormControl([]),
  });

  ngOnInit(): void {
    this.getTags();
    if (this.data.edit) {
      this.newTaskForm.patchValue(this.data.task!);
    }
  }

  getTags(): void {
    this.tagsService.getAll().subscribe({
      next: (tags) => {
        this.allTags = tags;
      },
      error: (error) => console.error(error),
    });
  }

  compareTags(tag1: Tag, tag2: Tag): boolean {
    return tag1.id === tag2.id;
  }

  createEditTask(): void {
    if (!this.newTaskForm.valid) return;
    let serviceCall: Observable<ToDoTask>;
    if (this.data.edit) {
      serviceCall = this.tasksService.update({
        ...this.data.task,
        ...this.newTaskForm.value,
      });
    } else {
      serviceCall = this.tasksService.create({
        ...this.newTaskForm.value,
      });
    }
    this.commonService.showLoader();
    serviceCall
      .pipe(finalize(() => this.commonService.hideLoader()))
      .subscribe({
        next: (newTask: ToDoTask) => {
          if (newTask) this.dialogRef.close(true);
        },
        error: (error) => console.error(error),
      });
  }
}
