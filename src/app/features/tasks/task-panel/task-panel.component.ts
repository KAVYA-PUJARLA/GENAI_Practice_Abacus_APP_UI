import { Component, OnInit, ViewChild } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { Task } from '../../../models/task.model';
import { ProgressService } from '../../../services/progress.service';
import { AiService } from '../../../services/ai.service';
import { AbacusBoardComponent } from '../../abacus/abacus-board/abacus-board.component';

@Component({
  selector: 'app-task-panel',
    standalone: true, // ✅ MUST
  imports: [AbacusBoardComponent,MatCardModule],
  templateUrl: './task-panel.component.html',
  styleUrl: './task-panel.component.scss'
})
export class TaskPanelComponent implements OnInit{
constructor(private taskService:TaskService,private progressService:ProgressService,private aiService:AiService){}
@ViewChild(AbacusBoardComponent) abacusBoard !:AbacusBoardComponent;
tasks:Task[]=[];
currentTask!:Task;
currentValue:number=0;
feedback = '';
  loadingAI = false;
  studentId = 'stu001';
  level = 1;
  score = 0;
  currentTaskIndex:number=0;
  ngOnInit(): void {
    this.loadTasks();
  }
loadTasks(){
  this.taskService.getTasksByLevel(this.level).subscribe({
    next:(tasks)=>{
      this.tasks=tasks;
      if(this.tasks.length){
        this.currentTask=this.tasks[0];
      }
    },error:(err)=>console.log(err)
  })
}
 onValueChanged(value: any) {
    this.currentValue = value;
  }
submitAnswer(){
  const isCorrect = this.currentValue=== this.currentTask.answer;

      this.progressService.saveProgress({
      studentId: this.studentId,
      taskId: this.currentTask._id,
      question: this.currentTask.question,
      correctAnswer: this.currentTask.answer,
      studentAnswer: this.currentValue,
      isCorrect,
      topic: this.currentTask.topic,
      level: this.currentTask.level
    }).subscribe();
  if(isCorrect){
    this.feedback = 'Correct';
    this.score++;
  }else{
    this.loadingAI= true;
    this.aiService.explainMistake({
       age: 6,
        level: 'beginner',
        question: this.currentTask.question,
        correctAnswer: this.currentTask.answer,
        studentAnswer: this.currentValue
    }).subscribe({
      next:res=>{
        this.feedback=`Wrong.....${res.message}`;
        this.loadingAI=false;
      },error:err=>{console.log(err)}
    })
  }
}
nextTask(){
  this.feedback='';
  this.currentValue=0;
  if(this.abacusBoard){
    this.abacusBoard.resetAbacus();
  }
  if(this.currentTaskIndex < this.tasks.length-1){
    this.currentTaskIndex++;
    this.currentTask=this.tasks[this.currentTaskIndex]
  }else{
    this.generateMoreTasks();
  }
}
generateMoreTasks(){
   this.aiService.generateTasks({
      age: 6,
      level: this.level,
      focusTopic: 'number-recognition'
    }).subscribe({
      next:(res)=>{
        this.tasks=res;
        this.currentTask= this.tasks[0];
        this.currentTaskIndex=0;
      },error:err=>{console.log(err)}
    })
}

}
