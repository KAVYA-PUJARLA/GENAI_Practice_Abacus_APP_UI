import { Component } from '@angular/core';
import { TaskPanelComponent } from '../../tasks/task-panel/task-panel.component';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  imports:[TaskPanelComponent],
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent {}