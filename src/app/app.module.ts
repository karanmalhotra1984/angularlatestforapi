import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';



import { AppRoutingModule } from './app-routing.module';

// NOTE: Components are standalone, no need for declarations
import { AppComponent } from './app.component';

@NgModule({
  imports: [
    FormsModule,
    HttpClientModule,
    BrowserModule,
    AppRoutingModule,
    AppComponent   // import standalone AppComponent
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
