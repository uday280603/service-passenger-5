import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Ipassenger } from '../../model/Ipassenger';
import { PassengerService } from '../../service/passenger.service';
import { SnackbarService } from '../../service/snack.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss'],
})
export class PassengerCardComponent implements OnInit {
  isInEditMode: boolean = false;

  @Input() getPassengerObj!: Ipassenger;
  @ViewChild('passengerFullName') passengerFullName!: ElementRef;
  @Output() emitCheckInFlag : EventEmitter<boolean> = new EventEmitter<boolean>()


  constructor(
    private _passengerService: PassengerService,
    private _snackbar: SnackbarService,
    private _matDialog: MatDialog,
  ) {}

  ngOnInit(): void {}

  onUpdate() {
    let val1: string = this.passengerFullName.nativeElement.value;
    if (val1.length > 0) {
      let UPADETD_OBJ: Ipassenger = {
        id: this.getPassengerObj.id,
        fullname: val1,
        checkedIn: this.getPassengerObj.checkedIn,
        checkInDate: this.getPassengerObj.checkInDate,
        children: this.getPassengerObj.children,
      };
      this._passengerService.onUpdate(UPADETD_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
          this.isInEditMode = false;
        },
      });
    }
  }

  onRemove(removeId: number) {
    let config = new MatDialogConfig();
    config.disableClose = true;
    config.width = '400px';
    config.data = `Are you sure to remove the passenger with id ${removeId}..?`;
    let matRef = this._matDialog.open(GetConfirmComponent, config);
    matRef.afterClosed().subscribe((getConfirmMsg) => {
      if (getConfirmMsg === true) {
        this._passengerService.onRemove(removeId).subscribe({
          next: (res) => {
            this._snackbar.openSnackbar(res.msg);
            if(this.getPassengerObj.checkInDate){
            this.emitCheckInFlag.emit(true)
            }
          },
          error: (err) => {
            this._snackbar.openSnackbar(err);
          },
        });
      }
    });
  }
}
