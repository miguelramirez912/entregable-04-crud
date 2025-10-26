import { Component } from '@angular/core';
import { Employee } from './models/employee';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
  employeeArray: Employee[] = [
    {id:1, name: 'Jorge', country: 'México'},
    {id:2, name: 'Patricia', country: 'Italia'},
    {id:3, name: 'Pedro', country: 'Brasil'}
  ]

  selectedEmployee: Employee = new Employee();

  
}
