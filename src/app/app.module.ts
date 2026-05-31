import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PassengerDashboardComponent } from './shared/passenger/passenger-dashboard/passenger-dashboard.component';
import { PassengerCardComponent } from './shared/passenger/passenger-card/passenger-card.component';
import { PassengerCountComponent } from './shared/passenger/passenger-count/passenger-count.component';
import { GetConfirmComponent } from './shared/passenger/get-confirm/get-confirm.component';
import { FormsModule } from '@angular/forms';
import { PassengerModule } from './shared/passenger/passenger.module';

@NgModule({
  declarations: [
    AppComponent,
    PassengerDashboardComponent,
    PassengerCardComponent,
    PassengerCountComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    PassengerModule,
    FormsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
