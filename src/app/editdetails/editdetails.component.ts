import { Component,Input } from '@angular/core';
import { ConserviceService,WebApiTab } from '../conservice.service';//new
import { FormsModule } from '@angular/forms';//new
import { CommonModule } from '@angular/common';//new
import { Router,ActivatedRoute } from '@angular/router';//new
import { RouterModule } from '@angular/router';//new
@Component({
  selector: 'app-editdetails',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './editdetails.component.html',
  styleUrl: './editdetails.component.css'
})
export class EditdetailsComponent {


  @Input() studentData:any={name:'',age:0,mark:0}; 
  id:number=0;
 
  constructor(public rest:ConserviceService,private route:ActivatedRoute,private router:Router){}

ngOnInit():void{
  var paramId=this.route.snapshot.paramMap.get("id");//id get from url/querystring
  if(paramId !==null && paramId!==undefined){
    this.id=+paramId;

  }


  this.rest.getWebApiTabwithid(this.id).subscribe((data:{})=>{
    this.studentData=data;
  });

}


updateProduct():void{
  this.rest.updateWebApiTab(this.id,this.studentData).subscribe((result)=>{
    this.router.navigate(['/AllDetails/']);
  },(err)=>{
    console.log(err);
  });
}
}
