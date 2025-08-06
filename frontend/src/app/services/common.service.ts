import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Injectable } from '@angular/core';
import { LoaderComponent } from '../shared/components/loader/loader.component';

@Injectable({
  providedIn: 'root',
})
export class CommonService {
  private overlayRef: OverlayRef | null = null;
  private loading = false;

  constructor(private overlay: Overlay) {}

  showLoader() {
    if (!this.loading) {
      this.loading = true;
      this.overlayRef = this.overlay.create({
        positionStrategy: this.overlay
          .position()
          .global()
          .centerHorizontally()
          .centerVertically(),
        hasBackdrop: true,
        backdropClass: 'loader-backdrop',
      });
      this.overlayRef.attach(new ComponentPortal(LoaderComponent));
    }
  }

  hideLoader() {
    if (this.loading) {
      this.loading = false;
      this.overlayRef?.dispose();
    }
  }
}
