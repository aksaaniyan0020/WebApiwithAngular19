import { Component } from '@angular/core';
import { ConserviceService, WebApiTab } from '../conservice.service';
import { Router,ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-selectdetails',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './selectdetails.component.html',
  styleUrl: './selectdetails.component.css'
})
export class SelectdetailsComponent {

  student:WebApiTab | undefined;
  id:number=0;
 
  constructor(public rest:ConserviceService,private route:ActivatedRoute,private router:Router){}

ngOnInit():void{
  var paramId=this.route.snapshot.paramMap.get("id");//id get from url/querystring
  if(paramId !==null && paramId!==undefined){
    this.id=+paramId;

  }
  this.rest.getWebApiTabwithid(this.id).subscribe(
    (data:WebApiTab)=>this.student={...data}
  );
}

}
