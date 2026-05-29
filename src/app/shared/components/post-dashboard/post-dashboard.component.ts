import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../models/post';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
postArr: Array<Ipost> = [
    {
      title: 'Angular',
      content: 'Angular is a TypeScript-based framework by Google used to build dynamic single-page web applications with powerful tools and structured architecture.',
      id: 'slkjf'
    },
    {
      title: 'React',
      content: 'React is a JavaScript library by Facebook for building fast user interfaces using reusable components and a virtual DOM rendering approach.',
      id: 'mxqrt'
    },
    {
      title: 'Express.js',
      content: 'Express.js is a minimal and flexible Node.js web framework that provides robust features for building fast and scalable backend web applications.',
      id: 'pqlmn'
    }
  ]

  editpost !: Ipost


  constructor(
    private _snackBar : SnackBarService

  ) { }

  ngOnInit(): void {
  }

    getnewpost(obj: Ipost){
    this.postArr.unshift(obj)
    this._snackBar.openSnackBar(`The post with id ${obj.id} is added successfully !!!`)
  }

  
  getedit(obj : Ipost){
    this.editpost = obj
  }

   getupdatePost(obj : Ipost){
    let getIndex = this.postArr.findIndex(p => p.id === obj.id)
    this.postArr[getIndex]= obj
    this._snackBar.openSnackBar(`The post with id ${obj.id} is updated successfully !!!`)

  }

   getRemoveId(id: string){
    let getIndex = this.postArr.findIndex(t => t.id === id)
    let deletePost = this.postArr.splice(getIndex, 1)
    this._snackBar.openSnackBar(`The Post ${deletePost[0].title} is removed successfully !!!`)
  }


}
