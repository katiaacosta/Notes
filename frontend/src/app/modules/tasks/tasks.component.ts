import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs';
import { ToDoTask } from '../../models/task.model';
import { CommonService } from '../../services/common.service';
import { TasksService } from '../../services/tasks.service';
import { SharedModule } from '../../shared/shared.module';
import { CreateEditTaskDialogComponent } from './components/create-task-dialog/create-task-dialog.component';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  providers: [TasksService],
})
export class TasksComponent {
  tasks: ToDoTask[] = [];
  areTasksActive: boolean = true;
  loading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private tasksService: TasksService,
    private commonService: CommonService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.areTasksActive = data['areTasksActive'] || false;
      this.getTasks();
    });
  }

  getTasks(): void {
    this.loading = true;
    this.commonService.showLoader();
    this.tasksService
      .getAll(this.areTasksActive)
      .pipe(
        finalize(() => {
          this.commonService.hideLoader();
          this.loading = false;
        })
      )
      .subscribe({
        next: (tasks) => (this.tasks = tasks),
        error: (error) => console.error(error),
      });
  }

  toggleStateTask(task: ToDoTask): void {
    this.commonService.showLoader();
    this.tasksService
      .toggleCompletedState(task)
      .pipe(finalize(() => this.commonService.hideLoader()))
      .subscribe({
        next: () => this.getTasks(),
        error: (error) => console.error(error),
      });
  }

  archiveTask(task: ToDoTask): void {
    this.commonService.showLoader();
    this.tasksService
      .toggleArchiveState(task)
      .pipe(finalize(() => this.commonService.hideLoader()))
      .subscribe({
        next: () => this.getTasks(),
        error: (error) => console.error(error),
      });
  }

  deleteTask(task: ToDoTask): void {
    this.commonService.showLoader();
    this.tasksService
      .delete(task.id)
      .pipe(finalize(() => this.commonService.hideLoader()))
      .subscribe({
        next: () => this.getTasks(),
        error: (error) => console.error(error),
      });
  }

  openCreateEditTaskDialog(edit: boolean = false, task?: ToDoTask): void {
    const dialogRef = this.dialog.open(CreateEditTaskDialogComponent, {
      panelClass: 'generic-dialog',
      data: { edit, task },
    });
    dialogRef
      .afterClosed()
      .subscribe((taskCreated: boolean) => taskCreated && this.getTasks());
  }
}
