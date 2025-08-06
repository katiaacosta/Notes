import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { finalize } from 'rxjs';
import { Tag } from '../../models/tag.model';
import { CommonService } from '../../services/common.service';
import { TagsService } from '../../services/tags.service';
import { SharedModule } from '../../shared/shared.module';
import { CreateEditTagDialogComponent } from './components/create-tag-dialog/create-tag-dialog.component';

@Component({
  selector: 'app-tags',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './tags.component.html',
  styleUrl: './tags.component.css',
  providers: [TagsService],
})
export class TagsComponent {
  tags: Tag[] = [];
  loading: boolean = false;
  constructor(
    private tagsService: TagsService,
    private commonService: CommonService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getTags();
  }

  getTags(): void {
    this.loading = true;
    this.commonService.showLoader();
    this.tagsService
      .getAll()
      .pipe(
        finalize(() => {
          this.commonService.hideLoader();
          this.loading = false;
        })
      )
      .subscribe({
        next: (tags) => (this.tags = tags),
        error: (error) => console.error(error),
      });
  }

  deleteTag(tag: Tag): void {
    this.commonService.showLoader();
    this.tagsService
      .delete(tag.id)
      .pipe(finalize(() => this.commonService.hideLoader()))
      .subscribe({
        next: () => this.getTags(),
        error: (error) => console.error(error),
      });
  }

  openCreateEditTagDialog(edit: boolean = false, tag?: Tag): void {
    const dialogRef = this.dialog.open(CreateEditTagDialogComponent, {
      panelClass: 'generic-dialog',
      data: { edit, tag },
    });
    dialogRef
      .afterClosed()
      .subscribe((tagCreated: boolean) => tagCreated && this.getTags());
  }
}
