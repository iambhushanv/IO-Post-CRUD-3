import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipost } from '../../models/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
  @Input() getPostArr !: Array<Ipost>
  @Output() emiteditobj : EventEmitter<Ipost> = new  EventEmitter<Ipost>()
  @Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()

  constructor(
    private _matDialog : MatDialog

  ) { }

  ngOnInit(): void {
  }

    trackByFun(index : number, post: Ipost){
    return post.id
  }

  
  onEdit(obj:Ipost){
    this.emiteditobj.emit(obj)
  }

   onRemove(id : string){
    
    let config = new MatDialogConfig()
    config.width = '350px'
    config.disableClose = true
    config.data = `Are you sure, you want to remove the Post with Id ${id} ?` 

    let matDilogR = this._matDialog.open(GetConfirmComponent,config)
    matDilogR.afterClosed().subscribe(isdelete => {
      if(isdelete === true){
        this.emitRemoveId.emit(id)
      }
    })
  }

}
