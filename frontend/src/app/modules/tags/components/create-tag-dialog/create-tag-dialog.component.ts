import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { finalize, Observable } from 'rxjs';
import { Tag } from '../../../../models/tag.model';
import { CommonService } from '../../../../services/common.service';
import { TagsService } from '../../../../services/tags.service';
import { SharedModule } from '../../../../shared/shared.module';

export interface CreateEditTagDialogData {
  edit: boolean;
  tag?: Tag;
}

@Component({
  selector: 'app-create-tag-dialog',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './create-tag-dialog.component.html',
  styleUrl: './create-tag-dialog.component.css',
  providers: [TagsService],
})
export class CreateEditTagDialogComponent {
  constructor(
    private dialogRef: MatDialogRef<CreateEditTagDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: CreateEditTagDialogData,
    private formBuilder: FormBuilder,
    private commonService: CommonService,
    private tagsService: TagsService
  ) {}

  newTagForm: FormGroup = this.formBuilder.group({
    name: ['', Validators.required],
  });

  ngOnInit(): void {
    if (this.data.edit) {
      this.newTagForm.patchValue(this.data.tag!);
    }
  }

  createEditTag(): void {
    if (!this.newTagForm.valid) return;
    let serviceCall: Observable<Tag>;
    if (this.data.edit) {
      serviceCall = this.tagsService.update({
        ...this.data.tag,
        ...this.newTagForm.value,
      });
    } else {
      serviceCall = this.tagsService.create({
        ...this.newTagForm.value,
      });
    }
    this.commonService.showLoader();
    serviceCall
      .pipe(finalize(() => this.commonService.hideLoader()))
      .subscribe({
        next: (newTag: Tag) => {
          if (newTag) this.dialogRef.close(true);
        },
        error: (error) => console.error(error),
      });
  }
}
