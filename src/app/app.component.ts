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

  openForEdit(employee: Employee){
    this.selectedEmployee = employee;
  }

  addOrEdit(){
    if (this.selectedEmployee.id == 0) {
      this.selectedEmployee.id = this.employeeArray.length + 1;
      this.employeeArray.push(this.selectedEmployee);
    }
    this.selectedEmployee = new Employee();
  }

  deleteEmployee(){
    if (confirm('Are you sure you want to delete it?')) {
      this.employeeArray = this.employeeArray.filter(employee => employee.id != this.selectedEmployee.id)
      this.selectedEmployee = new Employee();
    }
  }

}
