import { Routes } from '@angular/router';
import { InsertDBComponent } from './insert-db/insert-db.component';
import { SelectallComponent } from './selectall/selectall.component';
import { SelectdetailsComponent } from './selectdetails/selectdetails.component';
import { EditdetailsComponent } from './editdetails/editdetails.component';
export const routes: Routes = [
    {path:'',component:SelectallComponent},
    {path:'ins',component:InsertDBComponent},
    {path:'AllDetails',component:SelectallComponent},
     {path:'selectdetails/:id',component:SelectdetailsComponent},
      {path:'editdetails/:id',component:EditdetailsComponent}
];
