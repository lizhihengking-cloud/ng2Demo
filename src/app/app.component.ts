import { Component } from '@angular/core';
import {AuthService} from './demos/service/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  constructor(
    public authService: AuthService
  ) {}

  title = 'ng2Demo';
}
