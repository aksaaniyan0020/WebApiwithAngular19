import { Component } from '@angular/core';
import { ConserviceService,WebApiTab } from '../conservice.service';//new
import { FormsModule } from '@angular/forms';//new
import { CommonModule } from '@angular/common';//new
import { Router } from '@angular/router';//new
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-selectall',
  imports: [FormsModule,CommonModule,RouterModule],//new
  templateUrl: './selectall.component.html',
  styleUrl: './selectall.component.css'
})
export class SelectallComponent {

  Getdata:WebApiTab[]=[];//array created

  constructor(public details:ConserviceService,private router:Router){}

  ngOnInit():void{
    this.GetAllDetails();
  }
//api il ninnu details return ullathu kond subscribe il overline illa
  GetAllDetails():void{
    this.details.getAllWebApiTabs().subscribe((resp:any)=>{
      this.Getdata=resp;
    });
  }

delete(id:number):void{
  this.details.deleteWebApitab(id)
  .subscribe(()=>{
    this.GetAllDetails();

  },(err)=>{
    console.log(err);
  }
);

}




}
