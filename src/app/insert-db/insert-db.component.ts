import { Component,Input } from '@angular/core';//input is new
import { ConserviceService } from '../conservice.service';//new
import { Router } from '@angular/router';//new
import { FormsModule } from '@angular/forms';//new

@Component({
  selector: 'app-insert-db',
  imports: [FormsModule],//new
  templateUrl: './insert-db.component.html',
  styleUrl: './insert-db.component.css'
})
export class InsertDBComponent {
@Input() studentData={Name:'',Age:0,Mark:0};
constructor(private rest:ConserviceService,private router:Router){}
ngOnInit():void{

}

addstudentdata():void{//ee methodnu :void koduthae ithu insert aanu nadakkane..insertinu return aayi data onnumillathond
  //same subscribeinu overline varanum same resn
  this.rest.addWebApiTab(this.studentData).subscribe((result)=>{
    this.router.navigate(['/AllDetails']);
  }, (err) => {
    console.log(err);
  });
  }
}

