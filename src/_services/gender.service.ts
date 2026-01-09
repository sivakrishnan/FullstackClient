import { Injectable } from '@angular/core';
import { EndPoints } from '../_common/endpoints';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { GenderModel } from '../_model/gender.model';
import { APIResponse } from '../_model/apiresponse.model';

@Injectable({
  providedIn: 'root'
})
export class GenderService {

  constructor(private http: HttpClient) { }

  getAll(payload: any = {}): Observable<GenderModel[]> {
    return this.http.post<any>(EndPoints.GENDER.GETALL, payload).pipe(
      map(response => {
        let data = response.data ?? response;
        console.log('data from service:', data.result);
        return data.result;
      }),
      catchError(error => {
        console.error('Error fetching genders', error);
        return throwError(() => error);
      })
    );
  }

  delete(payload: number): Observable<APIResponse> {
    return this.http.post<any>(EndPoints.GENDER.DELETE, payload).pipe(
      map(response => {
        let data = response.data ?? response;
        console.log('data from service:', data.result);
        return data;
      }),
      catchError(error => {
        console.error('Error fetching genders', error);
        return throwError(() => error);
      })
    );
  }
}
