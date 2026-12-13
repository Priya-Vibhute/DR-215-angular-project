import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { catchError, filter, from, interval, map, Observable, of, retry, take } from 'rxjs';

@Component({
  selector: 'app-observable',
  imports: [CommonModule],
  templateUrl: './observable.component.html',
  styleUrl: './observable.component.css'
})
export class ObservableComponent {

  data:any[]=[]

  observable1 = new Observable((observer) => {

    setTimeout(() => { observer.next(11) }, 1000)
    setTimeout(() => { observer.next(12) }, 2000)
    setTimeout(() => { observer.next(13) }, 3000)
    setTimeout(() => { observer.next(14) }, 4000)
    setTimeout(() => { observer.next(15) }, 5000)
    setTimeout(() => { observer.next(16) }, 6000)
    // setTimeout(() => { observer.error("Something went wrong") }, 3500)
    setTimeout(()=>{observer.complete()},3500)




  })


  getData1() {

    this.data=[];
    this.observable1.subscribe({
      next: (v) => { this.data.push(v) },
      error: (error) => { alert(error) },
      complete: () => { alert("Process completed")}
    })
  }

  getData2()
  {
    this.data=[];
    from([12,56,45,67,45])
    .subscribe({
      next:(v)=> { this.data.push(v) },
    })

  }


  getData3()
  {
    this.data=[];
    of(12,"Hello",45,"Bye")
    .subscribe({
      next:(v)=> { this.data.push(v) },
    })

  }


  getdata4()
  {
    this.data=[];
    let sub= interval(1000)
    .pipe(
      map(v=>v+1)
    )
    .subscribe({
      next:(v)=> { this.data.push(v) },
    })


     setTimeout(() => { sub.unsubscribe() }, 5000)

  }


  getData5()
  {
      this.data=[];
     from([12,56,89,90,12,34])
     .pipe(
      filter(v=>v%2==0),
      take(2)
     ) 
     .subscribe({
      next:(v)=> { this.data.push(v) },
    })
  }


  getData6()
  {
     let sub= interval(1000)
    .pipe(
      map(v=>{
        if(v==3)
          throw new Error("Something went wrong")
        return v
      }),
      retry(2)
      ,
      catchError((error)=>{
        console.log(error.message)
        return of(12,67,45)
      })
    )
    .subscribe({
      next:(v)=> { this.data.push(v) },
    })

  }






}
