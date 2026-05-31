import { Component, EventEmitter, Output } from '@angular/core';
import { Rod } from '../../../models/rod.model';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-abacus-board',
  imports: [CommonModule],
  templateUrl: './abacus-board.component.html',
  styleUrl: './abacus-board.component.scss'
})
export class AbacusBoardComponent {
@Output() valueChanged = new EventEmitter<any>();
abacus: Rod[]=[ { rod: 'tens', top: false, bottom: 0 },
    { rod: 'ones', top: false, bottom: 0 }];
    placeMap= {ones:1,tens:10,hundreds:100,thousands:1000}
    toogleTop(rod:Rod){
      rod.top = !rod.top;
        this.emitValue();
    }
  emitValue() {
    this.valueChanged.emit(this.getValue());
  }
  getValue():number{
    return this.abacus.reduce((sum,rod)=>{
      const beadValue = (rod.top?5:0)+rod.bottom
      return sum + beadValue * this.placeMap[rod.rod]
    },0)
  }
  increaseBottom(rod:Rod){
    if(rod.bottom <4){
      rod.bottom ++;
      this.emitValue()
    }
  }
  decreaseBottom(rod:Rod){
    if (rod.bottom >0){
      rod.bottom -- ;
      this.emitValue();
    }
  }

  resetAbacus(){
    this.abacus.map(rod=>({
      ...rod ,
      bottom:0,
      top:false
    }))
  }
}


