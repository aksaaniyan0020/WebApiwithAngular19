import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';//newly added
import { Observable } from 'rxjs';//newly added

export interface WebApiTab{
  Id:number;
  Name:string;
  Age:number;
  Mark:number;
}
const endpoint='http://localhost:58726/api/API/'
@Injectable({
  providedIn: 'root'
})
export class ConserviceService {
  
//constructor injection
  constructor(private http: HttpClient) { }
//insert
  addWebApiTab(student:any):Observable<any>{
    return this.http.post(endpoint +'postwebapitab',student)
  }

//getall
//getwebapitab take this name from mvcapi-apiexample-apicontroller-to get all data
getAllWebApiTabs():Observable<any>{
  return this.http.get<WebApiTab>(endpoint +'getwebapitabs');
}

getWebApiTabwithid(id:number):Observable<any>{
  return this.http.get<WebApiTab>(endpoint +'getwebapitab/' + id);
}
deleteWebApitab(id:number):Observable<any>{
  return this.http.delete<WebApiTab>(endpoint + 'deletewebapitab/'+ id);
}

updateWebApiTab(id:number,student:WebApiTab):Observable<any>{
  return this.http.put<WebApiTab>(endpoint+ 'putwebapitab/' +id,student)
}



}
