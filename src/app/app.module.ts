import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './features/login/login.component';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [AppComponent,LoginComponent],
  imports: [
    CommonModule,ReactiveFormsModule  ,BrowserModule,HttpClientModule,
         RouterModule.forRoot(routes)
  ],
    bootstrap: [AppComponent]  // ✅ must be here
})
export class AppModule { }
