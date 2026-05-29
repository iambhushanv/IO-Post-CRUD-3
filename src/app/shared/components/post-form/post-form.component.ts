import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Ipost } from '../../models/post';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit, OnChanges {
isInEditMode : boolean = false
  @Output() emitnewPost : EventEmitter<Ipost> = new EventEmitter<Ipost>()
  @ViewChild('postForm') postForm !: NgForm
  @Input() editObj !: Ipost
  @Output() emitupdatePost : EventEmitter<Ipost> = new EventEmitter<Ipost>()

  constructor() { }

  ngOnInit(): void {
  }

   ngOnChanges(changes: SimpleChanges): void {
    let val = changes['editObj'].currentValue
    if(val){
      this.isInEditMode = true
      this.postForm.form.patchValue(this.editObj)
    }
  }

   onSubmit(){
    if(this.postForm.valid){
      let newPost: Ipost = {...this.postForm.value, id : Date.now().toString()}
      this.emitnewPost.emit(newPost)
      this.postForm.reset()

    }
  }

   onUpdate(){
    if(this.postForm.valid){
      let updatedPost : Ipost = {...this.postForm.value, id : this.editObj.id}

      this.emitupdatePost.emit(updatedPost)
      this.postForm.reset()
      this.isInEditMode = false
    }
  }


}
