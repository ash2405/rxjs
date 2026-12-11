import { Component, inject ,viewChild ,ElementRef} from '@angular/core';
import {
  interval,
  Subscription,
  timer,
  map,
  of,
  filter,
  sampleTime,
  combineLatest,
  merge,
  AsyncSubject,
  share,
  shareReplay,
  fromEvent,
  debounceTime,
  distinctUntilChanged,
  throwError,
  mergeMap,
  pluck,
  switchMap,
  take,
  concatMap,
  switchAll,
  delay,
  mergeAll,
  concatAll,
  forkJoin,
  retry
} from 'rxjs';
import { SignalsService } from '../../service/signals.service';
import { Observable, Subject } from 'rxjs';

@Component({
  selector: 'app-timer',
  imports: [],
  templateUrl: './timer.component.html',
  styleUrl: './timer.component.scss',
})
export class TimerComponent {
  private readonly signalService = inject(SignalsService);
  timerSub?: Subscription;
  buttonEvent = viewChild<ElementRef<HTMLButtonElement>>('buttonEvent');
  searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');
  startInterval(): void {
    let count = 1;
    this.timerSub = interval(1000).subscribe(() => {
      this.signalService.print(`Video Stream ${count++}`, 'liContainer');
    });
  }

  startTimer(): void {
    let count = 1;
    timer(4000).subscribe(() => {
      this.signalService.print(`Video Stream ${count++}`, 'liTimerContainer');
    });
  }

  coldObservable() {
    var obs = new Observable((obs) => {
      console.log('Observable starts');
      obs.next(Math.random());
      console.log('Observable Completed');
    });

    obs.subscribe((data) => {
      console.log('Subscriber 1', data);
    });

    obs.subscribe((data) => {
      console.log('Subscriber 1', data);
    });
  }

  hotObservable() {
    var obs = new Subject();

    obs.subscribe((data) => {
      console.log('Subscriber 1', data);
    });

    obs.next(10);

    obs.subscribe((data) => {
      console.log('Subscriber 2', data);
    });
    obs.next(20);
    obs.next(30);
  }

  mapFun() {
    var items = [1, 2, 3, 4, 5];

    of(...items)
      .pipe(
        filter((val) => val > 2),
        map((data) => data * 10),
      )
      .subscribe((data) => {
        console.log('Map Function', data);
      });
  }

  sample() {
    interval(1000)
      .pipe(sampleTime(3000))
      .subscribe((data) => {
        console.log('Sample Function', data);
      });
  }

  combineLatest() {
    var timer1 = interval(1000);
    var timer2 = interval(2000);

    combineLatest([timer1, timer2]).subscribe((data) => {
      console.log('Combine Latest Function', data);
    });
  }

  mergeFun() {
    var items1 = interval(1000);
    var items2 = interval(2000);
    merge(items1, items2).subscribe((data) => {
      console.log('Merge Function', data);
    });
  }

  asyncsubjectFun() {
    var asyncSubject = new AsyncSubject<number>();

    var subTime = interval(1000).subscribe((data) =>
      asyncSubject.next(Math.random()),
    );

    asyncSubject.subscribe({
      next: (data) => console.log('Async Subject Subscriber', data),
    });

    setTimeout(() => {
      asyncSubject.complete();
    }, 4000);
  }

  sharefun() {
       var subs = interval(1000).pipe(share());

    var sub1 = subs.subscribe((value) => console.log('A:', value));

    var sub2: Subscription;

    setTimeout(() => {
      sub2 = subs.subscribe((value) => console.log('B:', value));
    },5000)

    setTimeout(() => {
      console.log('Unsubscribing A');
      sub1.unsubscribe();
    },7000)
  }

  refcountfun(){
 var subs = interval(1000).pipe(shareReplay({bufferSize: 1, refCount: false}));

    var sub1 = subs.subscribe((value) => console.log('A:', value));

    var sub2: Subscription;
    var sub3: Subscription;

    setTimeout(() => {
      sub2 = subs.subscribe((value) => console.log('B:', value));
    },3000)

    setTimeout(() => {
      console.log('Unsubscribing A');
      sub1.unsubscribe();
    },5000)

    setTimeout(() => {
      console.log('Unsubscribing B');
      sub2.unsubscribe();
    },7000)

    setTimeout(() => {
      sub3 = subs.subscribe((value) => console.log('C:', value));
    },9000)

  }

  shareReplayFun(){
    var subs = interval(1000).pipe(shareReplay({bufferSize: 1, refCount: false}));

    var sub1 = subs.subscribe((value) => console.log('A:', value));
  let sub2: Subscription;
    setTimeout(() => {
     sub2 = subs.subscribe((value) => console.log('B:', value));
    },5000)
  }

  timeFun(){
    var time = timer(3000,1000)

    time.subscribe((data) => {
      console.log('Timer Function', data);
    })
  }
  ngAfterViewInit() {
    fromEvent(this.searchInput()!.nativeElement, 'keyup').pipe(
      debounceTime(1000),
      distinctUntilChanged()
    ).subscribe((data) => {
      var value = (data.target as HTMLInputElement).value;
      console.log('Search Input', value);
      })


   fromEvent(this.buttonEvent()!.nativeElement, 'click').subscribe((data) => {
      console.log('Button Clicked', data);
    }
   )
  }

  throwerror(){
   var item = interval(1000).pipe(
      mergeMap((data) => {

        if (data === 5){
        console.log('Data', data)
         return throwError(()=> new Error('Error Occured'))
        }
        return of(data)
      })
    )


    item.subscribe({
      next :(data:any) => {console.log('syubs Data', data)},
      error: (err:Error) => {console.log('Error', err)}
      }
    )
  }

  pluck(){
    of({name: 'John', age: 30}, {name: 'Jane', age: 25}, {name: 'Bob', age: 40})
    .pipe(
    pluck('age')
    ).subscribe((data:any) => {
      console.log('Pluck Data', data);
    }
    )
  }

  switchMap(){
    of(1,2,3,4,5).pipe(
      switchMap((data) => of(data * 10))
    ).subscribe((data:any) => {
      console.log('Switch Map Data', data);
    }
    )
  }

  mergeMap(){
    of(1,2,3,4,5).pipe(
      mergeMap((data) => 
        of(4,5,6,7,8).pipe(
        map((val) => `${val} <- ${data}`)
      )
      )
      
    ).subscribe((data:any) => {
      console.log('Merge Map Data', data);
    }
    )
  }

  concatFun(){
   of(1,2,3,4).pipe(
    concatMap((data) =>
      interval(1000).pipe(
        take(1),
        concatMap(()=> of(6,7,8).pipe(
          map((val) => `${val} <- ${data}`)
        ))
      )
    )
   ).subscribe((data:any) => {
      console.log('Concat Map Data', data); 
  }
   )
  }

  allfun(){
    var outer$ = of(
      of(1,2,3).pipe(delay(1000)),
      of(4,5,6).pipe(delay(1000)),
      of(7,8,9).pipe(delay(1000))
    )
    
    outer$.pipe(
    switchAll()
    ).subscribe((data:any) => {
      console.log('Switch All Data', data);
    })

    outer$.pipe(
    mergeAll()
    ).subscribe((data:any) => {
      console.log('Merge All Data', data);
    })

    outer$.pipe(
    concatAll()
    ).subscribe((data:any) => {
      console.log('Concat All Data', data);
    })
  }

  forkfun(){
    var a$= interval(1000).pipe(take(1))
    var b$= interval(3000).pipe(take(1))
    var c$= interval(5000).pipe(take(1))

    forkJoin([a$,b$,c$]).subscribe((data:any) => {
      console.log('Fork Join Data', data);
    })
  }

  retryFun(){
    var time = interval(1000).pipe(
      take(6),
      mergeMap((data)=>{
        if(data >=3){
         return  throwError(()=> new Error('failed'))
        }
        return of(data)
      })
    )

    time.pipe(
      retry(2)
    ).subscribe({
      next:(val)=> console.log(val),
      error:(err)=> console.log(err)
    })
  }
}
