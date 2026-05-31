import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../../service/passenger.service';
import { Ipassenger } from '../../model/Ipassenger';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {

  checkInArr : Ipassenger[] = []

  getAllPassenger : Ipassenger[] = [];

  constructor(private _passengerService : PassengerService) { }

  ngOnInit(): void {
    this.getAll()
  }
  getAll(){
    this._passengerService.fetchAll()
    .subscribe({
      next  : data =>{
        this.getAllPassenger = data;
        this.getCheckInPass()
      }
    })
  }
  getCheckInPass(){
    this.checkInArr = this.getAllPassenger.filter(p => {
      return p.checkedIn
    })
  }

  getCheckInFlag(flag : boolean){
    this.getCheckInPass()
  }

  trackByFun(index : number  , item : Ipassenger){
    return item.id
  }

}
