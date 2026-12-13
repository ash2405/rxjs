

# RxJS Filtering Operators – Complete Notes

## 1. Time-Based Filtering Operators

### 1.1 `debounceTime()`
- Waits until no new value arrives for the specified duration.
- New value aane par previous timer reset ho jaata hai.
- Mostly search autocomplete mein use hota hai.

```ts
of(1, 2, 3, 4).pipe(
  debounceTime(1000)
).subscribe(console.log);

// Output: 4
```

### 1.2 `auditTime()`
- Emits the latest value at the end of each time window.
- Window ke andar multiple values aayein, toh latest value emit hoti hai.

```ts
interval(300).pipe(
  auditTime(1000)
).subscribe(console.log);

// Approx Output: 2, 5, 8, 11...
```

### 1.3 `throttleTime()`
- Fixed duration ke liye throttle karta hai.
- By default, first value immediately emit hoti hai.
- Duration ke andar aane wali remaining values ignore hoti hain.

```ts
interval(500).pipe(
  throttleTime(1000)
).subscribe(console.log);

// Approx Output: 0, 2, 4, 6...
```

### 1.4 `throttle()`
- `throttle(notifier$)` mein notifier Observable decide karta hai ki throttling kab release hogi.
- By default, first value emit hoti hai.

```ts
interval(500).pipe(
  throttle(() => timer(1500))
).subscribe(console.log);

// Approx Output: 0, 3, 6, 9...
```

### 1.5 `sample()`
- Notifier Observable emit hone par source ki latest value emit karta hai.
- Agar notifier emit hota hai aur source se abhi tak koi value nahi aayi, toh kuch emit nahi hota.

```ts
interval(300).pipe(
  sample(interval(1000))
).subscribe(console.log);

// Approx Output: 2, 5, 8, 11...
```

### 1.6 `sampleTime()`
- Automatically specified interval par check karta hai ki source ne latest kya value emit ki hai.
- Latest available value emit karta hai.

```ts
interval(300).pipe(
  sampleTime(1000)
).subscribe(console.log);

// Approx Output: 2, 5, 8, 11...
```

---

## 2. Distinct Operators

### 2.1 `distinctUntilChanged()`
- Emits a value only when it is different from the immediately previous emitted value.
- Sirf consecutive duplicate values remove karta hai.

```ts
of(1, 1, 2, 2, 3, 1, 1).pipe(
  distinctUntilChanged()
).subscribe(console.log);

// Output: 1, 2, 3, 1

of(10, 20, 20, 30, 30, 4).pipe(
  distinctUntilChanged((prev, curr) => curr > prev)
  // Output: 10,4
).subscribe(console.log);
```

### 2.2 `distinctUntilKeyChanged('name')`
- Objects ke kisi specific property ko compare karta hai.
- Consecutive objects ki given property same hone par duplicate object emit nahi hota.

```ts
const users = [
  { id: 1, name: 'Ashish' },
  { id: 2, name: 'Ashish' },
  { id: 3, name: 'Rahul' },
  { id: 4, name: 'Rahul' },
  { id: 5, name: 'Amit' }
];

from(users).pipe(
  distinctUntilKeyChanged('name')
).subscribe(console.log);

// Output: Ashish, Rahul, Amit objects
```

### 2.3 `distinct()`
- Removes duplicate values across the entire stream.
- Sirf consecutive duplicates nahi, balki previously emitted duplicates bhi remove karta hai.

```ts
of(1, 2, 1, 3, 2, 4, 3).pipe(
  distinct()
).subscribe(console.log);

// Output: 1, 2, 3, 4
```

**Using object property:**

```ts
from(users).pipe(
  distinct(user => user.id)
).subscribe(console.log);
```

---

## 3. Take and Skip Operators

### 3.1 `take()`
- Takes the first N values and then completes the Observable.

```ts
of(10, 20, 30, 40, 50).pipe(
  take(3)
).subscribe(console.log);

// Output: 10, 20, 30
```

### 3.2 `takeLast(num)`
- Source complete hone ke baad last N values emit karta hai.

```ts
of(10, 20, 30, 40, 50).pipe(
  takeLast(2)
).subscribe(console.log);

// Output: 40, 50
```

### 3.3 `skip()`
- Skips the first N values and emits the remaining values.

```ts
of(10, 20, 30, 40, 50).pipe(
  skip(2)
).subscribe(console.log);

// Output: 30, 40, 50
```

### 3.4 `skipUntil(notifier$)`
- Jab tak notifier Observable emit nahi karta, tab tak source ki values skip hoti rahengi.

```ts
interval(1000).pipe(
skipUntil(timer(3500))
).subscribe(console.log);
```

### 3.5 `skipLast()`
- Source complete hone par last N values ko skip karta hai.
- Remaining previous values emit hoti hain.

```ts
of(10, 20, 30, 40, 50).pipe(
  skipLast(2)
).subscribe(console.log);

// Output: 10, 20, 30
```

### 3.6 `takeWhile(value => condition)`
- Jab tak condition true hai, values emit karta hai.
- First false condition aate hi Observable complete ho jaata hai.
- False condition wali value default behaviour mein emit nahi hoti.

```ts
of(1, 2, 3, 4, 1).pipe(
  takeWhile(value => value < 3)
).subscribe(console.log);

// Output: 1, 2
```

### 3.7 `skipWhile(value => condition)`
- Jab tak condition true hai, values skip karta hai.
- First false condition aate hi us value aur subsequent values ko emit karta hai.

```ts
of(1, 2, 3, 4, 1).pipe(
  skipWhile(value => value < 3)
).subscribe(console.log);

// Output: 3, 4, 1
```

**Remember:**
- `takeWhile()` → True par emit, false par stop.
- `skipWhile()` → True par skip, false aane par emit karna start.

---

## 4. First, Last and Single Operators

### 4.1 `first()`
- Emits the first value and then completes.
- Condition bhi provide kar sakte hain.

```ts
of(10, 20, 30, 40).pipe(
  first()
).subscribe(console.log);

// Output: 10
```

**With condition:**

```ts
of(10, 20, 30, 40).pipe(
  first(value => value > 20)
).subscribe(console.log);

// Output: 30
```

### 4.2 `last()`
- Source complete hone par last value emit karta hai.
- Condition ke saath bhi use kar sakte hain.

```ts
of(10, 20, 30, 40).pipe(
  last()
).subscribe(console.log);

// Output: 40
```

**With condition:**

```ts
of(10, 20, 30, 40).pipe(
  last(value => value < 40)
).subscribe(console.log);

// Output: 30
```

### 4.3 `single()`
- Exactly one value match honi chahiye.
- Zero ya multiple matching values hone par error throw karta hai.

```ts
of(10, 20, 30).pipe(
  single(value => value === 20)
).subscribe(console.log);

// Output: 20
```

---

## 5. Other Filtering Operators

### 5.1 `ignoreElements()`
- Ignores all `next()` notifications.
- But `error` and `complete` notifications pass karta hai.

```ts
of(10, 20, 30).pipe(
  ignoreElements()
).subscribe({
  next: value => console.log('Next:', value),
  complete: () => console.log('Completed')
});

// Output: Completed
```

### 5.2 `elementAt()`
- Emits the value at a specified zero-based index.
- Index 0 means first value.
- Index 2 means third value.
- Agar index available nahi hai toh error throw hota hai, unless default value di ho.

```ts
of(10, 20, 30, 40).pipe(
  elementAt(2)
).subscribe(console.log);

// Output: 30
```

**With default value:**

```ts
of(10, 20, 30).pipe(
  elementAt(5, 0)
).subscribe(console.log);

// Output: 0
```

### 5.3 `count()`
- Source complete hone par total emitted values count karta hai.
- Condition ke saath matching values count kar sakte hain.

```ts
of(10, 20, 30, 40).pipe(
  count()
).subscribe(console.log);

// Output: 4
```

**With condition:**

```ts
of(10, 20, 30, 40).pipe(
  count(value => value > 25)
).subscribe(console.log);

// Output: 2
```

### 5.4 `isEmpty()`
- Checks whether the source Observable emitted any value.
- Empty source → true.
- At least one value → false.

```ts
of(10, 20, 30).pipe(
  isEmpty()
).subscribe(console.log);

// Output: false
```

**Empty Observable:**

```ts
EMPTY.pipe(
  isEmpty()
).subscribe(console.log);

// Output: true
```

### 5.5 `find()`
- Emits the first value that satisfies the given condition.
- Match milne par immediately complete ho jaata hai.
- Agar koi value match nahi hoti, toh `undefined` emit karta hai.

```ts
of(10, 20, 30, 40).pipe(
  find(value => value > 20)
).subscribe(console.log);

// Output: 30
```

### 5.6 `findIndex()`
- Emits the index of the first value that satisfies the condition.
- Agar koi value match nahi hoti, toh -1 emit karta hai.

```ts
of(10, 20, 30, 40).pipe(
  findIndex(value => value > 20)
).subscribe(console.log);

// Output: 2
```

**No matching value:**

```ts
of(10, 20, 30).pipe(
  findIndex(value => value > 50)
).subscribe(console.log);

// Output: -1
```

### 5.7 `partition()`
- Splits one Observable into two Observables based on a condition.
- First Observable mein condition true values.
- Second Observable mein condition false values.

```ts
const [even$, odd$] = partition(
  of(1, 2, 3, 4, 5),
  value => value % 2 === 0
);

even$.subscribe(value => console.log('Even:', value));
odd$.subscribe(value => console.log('Odd:', value));

// Output:
// Even: 2
// Even: 4
// Odd: 1
// Odd: 3
// Odd: 5
```

**Note:** `partition()` RxJS 7.5+ mein deprecated hai. New code mein `filter()` use karke separate streams create kar sakte hain.

---

## 6. Quick Revision – Interview Differences

| Operators | Difference |
|---|---|
| `debounceTime()` | Waits until source becomes silent |
| `auditTime()` | Emits latest value at the end of each time window |
| `throttleTime()` | Emits first value by default, then suppresses during window |
| `sampleTime()` | Samples latest value at regular intervals |
| `sample()` | Samples latest value when notifier emits |
| `throttle()` | Notifier decides when throttling ends |
| `distinctUntilChanged()` | Removes consecutive duplicates |
| `distinct()` | Removes duplicates across the entire stream |
| `take()` | Takes first N values |
| `takeLast()` | Takes last N values |
| `skip()` | Skips first N values |
| `skipLast()` | Skips last N values |
| `takeWhile()` | Emits while condition is true |
| `skipWhile()` | Skips while condition is true |
| `first()` | Emits first matching value |
| `last()` | Emits last matching value |
| `single()` | Requires exactly one matching value |
| `find()` | Emits first matching value |
| `findIndex()` | Emits index of first matching value |
| `elementAt()` | Emits value at specified index |
| `count()` | Counts emitted values |
| `isEmpty()` | Checks whether source emitted anything |
| `ignoreElements()` | Ignores next notifications |
| `partition()` | Splits stream into two based on condition |

## 7. Important Interview Points

1. `takeLast()`, `last()`, `count()`, `single()` and `toArray()` generally need source completion before producing their final result.
2. `find()` emits `undefined` if no match is found, whereas `findIndex()` emits `-1`.
3. `first()` and `single()` can throw errors if no matching value is found.
4. `elementAt()` uses zero-based indexing.
5. `distinctUntilChanged()` compares only consecutive emitted values.
6. `distinct()` remembers previously seen keys/values and can maintain internal state.
7. `takeWhile()` stops at the first false condition.
8. `skipWhile()` starts emitting from the first false condition.
9. `ignoreElements()` ignores values but still forwards completion and errors.
10. `take()` can unsubscribe from an infinite source after taking the required number of values.

```
Compare:
- distinctUntilChanged() → Removes consecutive duplicates.
- distinct() → Removes duplicates already seen anywhere in the stream.
```
#
# RxJS Notes – Combination, Sharing, Creation & Transformation Operators

> **Goal:** RxJS operators ko simple Hindi + English explanation, practical code examples aur output ke saath understand karna.

---

# Part 1: Combination Operators

## 1. combineLatest()

**Meaning:** Multiple Observables ki latest values ko combine karta hai.

- Har Observable se minimum 1 value aani chahiye.
- Uske baad kisi bhi Observable se new value aaye, combined latest values emit hoti hain.
- Agar koi source bina value emit kiye complete ho jaye, output emit nahi hota.

### Example 1: Basic

```ts
const name$ = of('Ashish');
const age$ = of(30);

combineLatest([name$, age$]).subscribe(console.log);
```

**Output:**

```text
['Ashish', 30]
```

**Understand:** Dono Observables ki latest values ko combine karke ek array milta hai.

### Example 2: Different emission timing

```ts
const a$ = interval(1000).pipe(take(3));
const b$ = interval(1500).pipe(take(2));

combineLatest([a$, b$]).subscribe(console.log);
```

**Approx. Output:**

```text
[0, 0]
[1, 0]
[1, 1]
[2, 1]
```

**Understand:**

- `combineLatest` tab tak output nahi deta jab tak dono sources se first value na aa jaye.
- Uske baad kisi bhi source ki new value aane par latest values ka combination emit hota hai.

**Use Case:** Multiple form fields ki latest values ek saath track karna.

---

## 2. withLatestFrom()

**Meaning:** Main Observable ke emit karne par doosre Observable ki latest value ke saath output deta hai.

- Secondary Observable se minimum 1 value aani chahiye.
- Output sirf main Observable ke emit karne par aata hai.
- Secondary Observable akela emit kare toh output nahi aata.

### Example 1: Basic

```ts
const a$ = of(1, 2, 3);
const b$ = of(10, 20);

a$.pipe(
  withLatestFrom(b$)
).subscribe(console.log);
```

**Output:**

```text
[1, 20]
[2, 20]
[3, 20]
```

**Understand:**

`withLatestFrom` pehle secondary Observable `b$` ko subscribe karta hai.

`b$` synchronously `10` aur `20` emit karta hai. Isliye uski latest value `20` hai.

Uske baad main Observable `a$` ke har emission ke saath wahi value aati hai.

**Use Case:** Button click ke time form ki latest value lena.

### Example 2: Button click and form value

```ts
const buttonClick$ = fromEvent(button, 'click');
const formValue$ = this.form.valueChanges;

buttonClick$.pipe(
  withLatestFrom(formValue$)
).subscribe(([event, formValue]) => {
  console.log('Latest Form Value:', formValue);
});
```

**Important:** Agar secondary Observable ne abhi tak koi value emit nahi ki, toh main Observable ke emissions par bhi output nahi aayega.

---

## 3. forkJoin()

**Meaning:** Sabhi Observables ke complete hone ka wait karta hai, phir unki last emitted values ko combine karke exactly one output deta hai.

- Sabhi sources ko complete hona chahiye.
- Har source se minimum 1 value aani chahiye.
- Output sirf ek baar emit hota hai.
- Agar koi source complete hi nahi hota, output nahi aayega.
- Agar koi source bina value emit kiye complete ho, `forkJoin` bhi bina output ke complete hota hai.

### Example 1: Basic

```ts
const user$ = of('Ashish', 'Rahul');
const score$ = of(10, 20, 30);

forkJoin([user$, score$]).subscribe(console.log);
```

**Output:**

```text
['Rahul', 30]
```

**Understand:** Har Observable ki last emitted value li jaati hai.

### Example 2: Multiple API requests

```ts
forkJoin({
  user: this.http.get('/api/user'),
  posts: this.http.get('/api/posts'),
  comments: this.http.get('/api/comments')
}).subscribe(result => {
  console.log(result.user);
  console.log(result.posts);
  console.log(result.comments);
});
```

**Understand:** Teeno HTTP requests complete hone ke baad ek combined result milega.

**Use Case:** Multiple HTTP requests complete hone ke baad combined result display karna.

---

## 4. zip()

**Meaning:** Multiple Observables ki values ko unke emission order/index ke according combine karta hai.

- First value + First value.
- Second value + Second value.
- Third value + Third value.
- Matching values available hone par output emit hota hai.

### Example 1: Basic

```ts
const a$ = of(1, 2, 3);
const b$ = of(10, 20, 30);

zip(a$, b$).subscribe(console.log);
```

**Output:**

```text
[1, 10]
[2, 20]
[3, 30]
```

**Understand:** Dono Observables ki same position wali values combine hoti hain.

### Example 2: Different lengths

```ts
const a$ = of(1, 2, 3);
const b$ = of(10, 20);

zip(a$, b$).subscribe(console.log);
```

**Output:**

```text
[1, 10]
[2, 20]
```

**Understand:** `b$` mein sirf 2 values hain, isliye third pair nahi banega.

**Use Case:** Two streams ki corresponding values ko pair karna.

---

## 5. merge()

**Meaning:** Multiple Observables ko ek single Observable mein merge karta hai.

- Kisi bhi source se value aaye, output mein emit hoti hai.
- Values ko index ke basis par combine nahi karta.
- Output order actual emission timing par depend karta hai.

### Example 1: Basic

```ts
const a$ = of(1, 2, 3);
const b$ = of(10, 20, 30);

merge(a$, b$).subscribe(console.log);
```

**Output:**

```text
1
2
3
10
20
30
```

**Understand:** Dono synchronous Observables hain. `merge` pehle `a$` subscribe karta hai, phir `b$`.

### Example 2: Asynchronous

```ts
const a$ = interval(1000).pipe(take(3));
const b$ = interval(1500).pipe(take(2));

merge(a$, b$).subscribe(console.log);
```

**Approx. Output:**

```text
0  // a$
0  // b$
1  // a$
1  // b$
2  // a$
```

**Use Case:** Multiple event streams ko ek common stream mein listen karna.

---

# Part 2: Sharing & Multicasting Operators

## 6. share()

**Meaning:** Multiple subscribers ke beech same Observable execution share karta hai.

- Multiple subscribers same source execution share karte hain.
- Duplicate source execution avoid hota hai.
- Past values replay nahi hoti.
- Late subscriber ko subscription ke baad ki values milti hain.

### Example 1: Basic

```ts
const data$ = interval(1000).pipe(
  share()
);

data$.subscribe(v => console.log('A:', v));

setTimeout(() => {
  data$.subscribe(v => console.log('B:', v));
}, 2500);
```

**Approx. Output:**

```text
A: 0
A: 1
A: 2
B: 2
A: 3
B: 3
A: 4
B: 4
```

**Understand:**

- A pehle subscribe karta hai.
- B 2.5 seconds baad subscribe karta hai.
- B ko previous values replay nahi hoti.
- Dono same running source se future values receive karte hain.

**Use Case:** Ek source execution ko multiple subscribers ke beech share karna.

---

## 7. shareReplay(1)

**Meaning:** Source execution share karta hai aur latest emitted value ko replay karta hai.

- `shareReplay(1)` ka matlab latest 1 value buffer mein store karna.
- New subscriber ko latest stored value immediately milti hai.
- Uske baad future values bhi receive hoti hain.
- `1` buffer size hai, emission limit nahi.

### Example 1: Basic

```ts
const data$ = interval(1000).pipe(
  shareReplay(1)
);

data$.subscribe(v => console.log('A:', v));

setTimeout(() => {
  data$.subscribe(v => console.log('B:', v));
}, 3000);
```

**Approx. Output:**

```text
A: 0
A: 1
A: 2
B: 2
A: 3
B: 3
A: 4
B: 4
```

**Understand:**

- A continuously values receive kar raha hai.
- B 3 seconds baad subscribe karta hai.
- B ko latest buffered value immediately milti hai.
- Uske baad B future values receive karta hai.

**Use Case:** Latest API result/state ko late subscribers ke saath reuse karna.

---

## 8. shareReplay() - refCount

**Meaning:** `refCount` decide karta hai ki last subscriber unsubscribe hone par shared source ka kya hoga.

### A. refCount: true

- Jab last subscriber unsubscribe karta hai, source disconnect ho jaata hai.
- Non-completing source jaise `interval` disconnect ho sakta hai.
- Agar baad mein new subscriber aata hai, fresh execution start hoti hai.

```ts
const data$ = interval(1000).pipe(
  shareReplay({
    bufferSize: 1,
    refCount: true
  })
);
```

### B. refCount: false

- Last subscriber unsubscribe hone par bhi source connected reh sakta hai.
- Source background mein continue kar sakta hai.
- New subscriber ko latest buffered value mil sakti hai.

```ts
const data$ = interval(1000).pipe(
  shareReplay({
    bufferSize: 1,
    refCount: false
  })
);
```

### Example Flow

1. `sub1.subscribe()` → Source start.
2. 3 seconds baad `sub2.subscribe()` → Dono same source share karte hain.
3. `sub1.unsubscribe()` → `sub2` active hai, source continue.
4. `sub2.unsubscribe()` → Ab koi subscriber nahi.
5. Kuch seconds baad `sub3.subscribe()`.

**Case 1: refCount: true**

- Old source disconnect ho chuka hai.
- `sub3` subscribe karega toh fresh source execution start hogi.
- Non-completing `interval` ke case mein values fresh start hongi.

**Case 2: refCount: false**

- Old source background mein running reh sakta hai.
- `sub3` ko latest buffered value mil sakti hai.
- Source wahi se continue karega.

**Important:** `refCount: false` mein `interval` jaise non-completing source subscribers zero hone ke baad bhi chalte reh sakte hain. Unnecessary background work ka dhyan rakho.

### bufferSize vs count

| Property / Operator | Meaning |
|---|---|
| bufferSize | Replay kitni latest values store karega |
| take(count) | Maximum kitni values emit karke stream complete karni hai |

**Example:**

```ts
interval(1000).pipe(
  take(3)
).subscribe(console.log);
```

**Output:**

```text
0
1
2
```

**Understand:**

- `bufferSize: 3` → Latest 3 values memory mein store hongi.
- `take(3)` → Maximum 3 values emit hongi, phir Observable complete ho jayega.

---

# Part 3: Creation Operators

## 9. of()

**Meaning:** `of()` multiple values ko arguments ke form mein leta hai aur unhe one by one emit karta hai.

- Har argument ek separate emission hota hai.
- Values synchronously emit hoti hain.
- Saari values emit hone ke baad Observable complete ho jaata hai.
- Array ko bhi ek single value ke roop mein emit kar sakta hai.

### Example 1: Multiple Values

```ts
of(10, 20, 30).subscribe({
  next: value => console.log(value),
  complete: () => console.log('Completed')
});
```

**Output:**

```text
10
20
30
Completed
```

### Example 2: Array as one value

```ts
of([10, 20, 30]).subscribe(console.log);
```

**Output:**

```text
[10, 20, 30]
```

**Important:**

`of([1,2,3])` array ko single value emit karta hai.

`from([1,2,3])` array ke elements ko individually emit karta hai.

---

## 10. from()

**Meaning:** `from()` ek input accept karta hai aur usko Observable mein convert karta hai.

Supported inputs:

- Array
- Promise
- String
- Set
- Map
- Observable
- ArrayLike
- Iterable

### Example 1: Array

```ts
from([10, 20, 30]).subscribe(console.log);
```

**Output:**

```text
10
20
30
```

### Example 2: Promise

```ts
const promise = Promise.resolve('Hello');

from(promise).subscribe(console.log);
```

**Output:**

```text
Hello
```

### Example 3: String

```ts
from('Hello').subscribe(console.log);
```

**Output:**

```text
H
e
l
l
o
```

**Understand:** `from()` iterable values ko individually emit karta hai.

---

## 11. fromEvent()

**Meaning:** `fromEvent()` kisi DOM event ko Observable mein convert karta hai.

- Button click, mouse move, keyup, keydown jaise events listen kar sakta hai.
- Event trigger hone par value emit karta hai.
- Har event par new value emit hoti hai.
- Jab tak unsubscribe nahi karte, events listen karta rehta hai.

### Example 1: Button Click

```ts
const button = document.querySelector('button');

fromEvent(button!, 'click').subscribe(event => {
  console.log('Button Clicked', event);
});
```

**Output:**

```text
Button Clicked PointerEvent
```

Output tabhi aayega jab button click hoga.

### Example 2: Unsubscribe

```ts
const click$ = fromEvent(button!, 'click');

const sub = click$.subscribe(() => {
  console.log('Clicked');
});

sub.unsubscribe();
```

**Understand:** Unsubscribe ke baad click events listen nahi honge.

---

## 12. timer()

**Meaning:** `timer()` specified time ke baad value emit karta hai.

### Example 1: timer(3000)

```ts
timer(3000).subscribe(console.log);
```

**Output:**

```text
// 3 seconds baad
0
```

Observable ek value emit karke complete ho jaata hai.

### Example 2: timer(3000, 1000)

```ts
timer(3000, 1000).subscribe(console.log);
```

**Output:**

```text
After 3 seconds -> 0
After 4 seconds -> 1
After 5 seconds -> 2
After 6 seconds -> 3
After 7 seconds -> 4
```

**Understand:**

- First argument: Initial delay.
- Second argument: Repeated emission interval.
- First emission 3 seconds baad hogi.
- Uske baad har 1 second mein next value emit hogi.

---

## 13. range()

**Meaning:** `range()` specified starting number se given count tak numbers emit karta hai.

Syntax:

```ts
range(start, count)
```

### Example

```ts
range(4, 3).subscribe(console.log);
```

**Output:**

```text
4
5
6
```

**Understand:**

- `4` is starting number.
- `3` is total number of values.
- Isliye output 4, 5, 6 hoga.

---

## 14. defer()

**Meaning:** `defer()` Observable ko subscription ke time create karta hai.

- Factory function har subscription par execute hota hai.
- Har subscriber ko fresh Observable mil sakta hai.
- Returned Observable ko automatically subscribe karta hai.

### Example 1: Basic

```ts
const data$ = defer(() => {
  console.log('Observable Created');
  return of(Math.random());
});

data$.subscribe(console.log);
data$.subscribe(console.log);
```

**Output:**

```text
Observable Created
0.1234...

Observable Created
0.5678...
```

Actual random values different hongi.

**Understand:** Har subscription par factory function execute hota hai.

### Example 2: Angular API with latest token

```ts
const user$ = defer(() => {
  const token = localStorage.getItem('token');

  return this.http.get('/api/user', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
});
```

**Use Case:** Subscription ke time latest token ya value read karna.

---

## 15. throwError()

**Meaning:** `throwError()` Observable ke andar error notification create karta hai.

### Example 1: Basic

```ts
const error$ = throwError(
  () => new Error('Something went wrong')
);

error$.subscribe({
  next: data => console.log(data),
  error: err => console.log('Error:', err.message),
  complete: () => console.log('Completed')
});
```

**Output:**

```text
Error: Something went wrong
```

**Understand:**

- `next()` execute nahi hoga.
- `error()` execute hoga.
- Error ke baad stream terminate ho jaati hai.
- `complete()` execute nahi hoga.

### Example 2: Conditional error with mergeMap

```ts
interval(1000).pipe(
  mergeMap(data => {
    if (data === 5) {
      return throwError(
        () => new Error('Error Occurred')
      );
    }

    return of(data);
  })
).subscribe({
  next: data => console.log('Data:', data),
  error: err => console.log('Error:', err.message)
});
```

**Output:**

```text
Data: 0
Data: 1
Data: 2
Data: 3
Data: 4
Error: Error Occurred
```

**Understand:** Jaise hi `data === 5` hota hai, error emit hota hai aur stream terminate ho jaati hai.

---

## 16. EMPTY and NEVER

### EMPTY

**Meaning:** Immediately complete ho jaata hai bina koi value emit kiye.

```ts
EMPTY.subscribe({
  next: value => console.log('Next:', value),
  error: err => console.log('Error:', err),
  complete: () => console.log('Completed')
});
```

**Output:**

```text
Completed
```

- next() → No
- error() → No
- complete() → Yes

### NEVER

**Meaning:** Na koi value emit karta hai, na complete hota hai, na error deta hai.

```ts
NEVER.subscribe({
  next: value => console.log(value),
  complete: () => console.log('Completed')
});
```

**Output:**

```text
// No output
```

**Difference:**

| EMPTY | NEVER |
|---|---|
| Immediately complete | Never complete |
| No value emit | No value emit |
| Complete callback runs | Complete callback does not run |

---

## 17. iif()

**Meaning:** Condition ke basis par do Observables mein se ek select karta hai.

- Condition true → First Observable.
- Condition false → Second Observable.
- Condition subscription ke time check hoti hai.

### Example

```ts
const isLoggedIn = true;

const data$ = iif(
  () => isLoggedIn,
  of('Welcome User'),
  of('Please Login')
);

data$.subscribe(console.log);
```

**Output:**

```text
Welcome User
```

### Example 2: False condition

```ts
const isLoggedIn = false;

const data$ = iif(
  () => isLoggedIn,
  of('Welcome User'),
  of('Please Login')
);

data$.subscribe(console.log);
```

**Output:**

```text
Please Login
```

---

## 18. generate()

**Meaning:** Condition ke basis par sequence of values generate karta hai.

Syntax:

```ts
generate(
  initialState,
  condition,
  iterate
)
```

### Example

```ts
generate(
  1,
  value => value <= 5,
  value => value + 1
).subscribe(console.log);
```

**Output:**

```text
1
2
3
4
5
```

**Understand:**

1. Initial value = 1
2. Condition check = value <= 5
3. Value emit hoti hai.
4. Iterate function next value generate karta hai.
5. Condition false hone par sequence stop ho jaati hai.

---

# Part 4: Transformation Operators

## 19. map()

**Meaning:** Observable se aane wali har value ko transform karta hai.

### Example 1: Basic

```ts
of(10, 20, 30).pipe(
  map(value => value * 2)
).subscribe(console.log);
```

**Output:**

```text
20
40
60
```

### Example 2: Returning Observable

```ts
of(1, 2, 3).pipe(
  map(value => of(value * 10))
).subscribe(console.log);
```

**Output:**

```text
Observable
Observable
Observable
```

**Understand:** `map()` sirf transformation karta hai. Agar callback Observable return karta hai, toh `map()` usko automatically subscribe ya flatten nahi karta.

### Example 3: switchMap

```ts
of(1, 2, 3).pipe(
  switchMap(value => of(value * 10))
).subscribe(console.log);
```

**Output:**

```text
10
20
30
```

**Important:**

- `map()` → Observable ko Observable hi rakhta hai.
- `switchMap()` → Inner Observable ko subscribe karke values emit karta hai.

---

## 20. mapTo() – Legacy

**Meaning:** Har emitted value ko ek fixed value se replace karta hai.

```ts
of(1, 2, 3).pipe(
  mapTo('Hello')
).subscribe(console.log);
```

**Output:**

```text
Hello
Hello
Hello
```

**Important:** `mapTo()` RxJS 7.2 se deprecated hai.

Modern replacement:

```ts
of(1, 2, 3).pipe(
  map(() => 'Hello')
).subscribe(console.log);
```

---

## 21. pluck() – Legacy

**Meaning:** Object se property extract karne ke liye use hota tha.

### Example 1: Property

```ts
of(
  { id: 1, name: 'Rahul' },
  { id: 2, name: 'Amit' }
).pipe(
  pluck('name')
).subscribe(console.log);
```

**Output:**

```text
Rahul
Amit
```

### Example 2: Nested Property

```ts
of({
  id: 1,
  profile: {
    city: 'Indore'
  }
}).pipe(
  pluck('profile', 'city')
).subscribe(console.log);
```

**Output:**

```text
Indore
```

**Important:** `pluck()` RxJS 7.2 se deprecated hai.

Modern replacement:

```ts
of({
  id: 1,
  profile: {
    city: 'Indore'
  }
}).pipe(
  map(data => data.profile.city)
).subscribe(console.log);
```

---

## 22. switchMap()

**Meaning:** New outer value aate hi previous inner Observable ko unsubscribe (cancel) karta hai aur latest inner Observable ko subscribe karta hai.

### Example 1: Basic

```ts
of(1, 2, 3).pipe(
  switchMap(value => of(value * 10))
).subscribe(console.log);
```

**Output:**

```text
10
20
30
```

### Example 2: Previous inner cancellation

```ts
of(1, 2, 3).pipe(
  switchMap(value =>
    interval(1000).pipe(
      map(count => `Outer: ${value}, Inner: ${count}`)
    )
  )
).subscribe(console.log);
```

**Output:**

```text
Outer: 3, Inner: 0
Outer: 3, Inner: 1
Outer: 3, Inner: 2
...
```

**Understand:**

- Outer `of()` synchronously 1, 2, 3 emit karta hai.
- 1 aur 2 ke inner Observables cancel ho jaate hain.
- Sirf 3 ka inner Observable active rehta hai.

**Use Case:** Search autocomplete. New search aate hi previous API request cancel karna.

---

## 23. mergeMap()

**Meaning:** Har outer emission ke liye inner Observable create karta hai aur sabhi inner Observables ko parallel execute karta hai.

- Previous inner Observable cancel nahi hota.
- Multiple inner Observables simultaneously active ho sakte hain.
- Values jis order mein emit hoti hain, usi order mein output aata hai.

### Example 1: Basic

```ts
of(1, 2, 3).pipe(
  mergeMap(value => of(value * 10))
).subscribe(console.log);
```

**Output:**

```text
10
20
30
```

### Example 2: Parallel interval

```ts
of(1, 2, 3).pipe(
  mergeMap(data =>
    interval(1000).pipe(
      take(3),
      map(val => `Outer: ${data}, Inner: ${val}`)
    )
  )
).subscribe(console.log);
```

**Output:**

```text
Outer: 1, Inner: 0
Outer: 2, Inner: 0
Outer: 3, Inner: 0

Outer: 1, Inner: 1
Outer: 2, Inner: 1
Outer: 3, Inner: 1

Outer: 1, Inner: 2
Outer: 2, Inner: 2
Outer: 3, Inner: 2
```

**Understand:**

- Teeno inner Observables parallel execute hote hain.
- Sabhi 1 second baad first value emit karte hain.
- Kisi bhi previous inner ko cancel nahi kiya jaata.

### mergeMap() vs merge()

```ts
merge(
  of(1, 2),
  of(3, 4)
).subscribe(console.log);
```

**Output:**

```text
1
2
3
4
```

`merge()` existing Observables ko combine karta hai.

```ts
of(1, 2).pipe(
  mergeMap(data => of(data, data * 10))
).subscribe(console.log);
```

**Output:**

```text
1
10
2
20
```

`mergeMap()` outer values ko inner Observables mein map karta hai aur flatten karta hai.

### Example 3: Nested Observable

```ts
of(1, 2, 3, 4).pipe(
  mergeMap(data =>
    interval(1000).pipe(
      take(1),
      mergeMap(() =>
        of(6, 7, 8).pipe(
          map(val => `${val} <- ${data}`)
        )
      )
    )
  )
).subscribe(console.log);
```

**Output:**

```text
6 <- 1
7 <- 1
8 <- 1

6 <- 2
7 <- 2
8 <- 2

6 <- 3
7 <- 3
8 <- 3

6 <- 4
7 <- 4
8 <- 4
```

**Understand:** Inner `mergeMap()` interval ke emit karne ke baad `of(6,7,8)` ko subscribe aur flatten karta hai.

---

## 24. concatMap()

**Meaning:** Inner Observables ko sequentially execute karta hai.

- Ek time par sirf ek inner Observable active hota hai.
- Next inner Observable previous ke complete hone ka wait karta hai.
- Outer values queue mein wait karti hain.

### Example 1: Basic

```ts
of(1, 2, 3).pipe(
  concatMap(value =>
    interval(1000).pipe(
      take(2),
      map(count => `Outer: ${value}, Inner: ${count}`)
    )
  )
).subscribe(console.log);
```

**Output:**

```text
Outer: 1, Inner: 0
Outer: 1, Inner: 1

Outer: 2, Inner: 0
Outer: 2, Inner: 1

Outer: 3, Inner: 0
Outer: 3, Inner: 1
```

**Understand:**

- First inner Observable complete hoga.
- Uske baad second start hoga.
- Second complete hone ke baad third start hoga.

### Example 2: Nested Observable

```ts
of(1, 2, 3, 4).pipe(
  concatMap(data =>
    interval(1000).pipe(
      take(1),
      concatMap(() =>
        of(6, 7, 8).pipe(
          map(val => `${val} <- ${data}`)
        )
      )
    )
  )
).subscribe(console.log);
```

**Output:**

```text
6 <- 1
7 <- 1
8 <- 1

6 <- 2
7 <- 2
8 <- 2

6 <- 3
7 <- 3
8 <- 3

6 <- 4
7 <- 4
8 <- 4
```

**Understand:** Har outer value ke liye inner Observable complete hone ke baad next outer value process hoti hai.

---

## 25. exhaustMap()

**Meaning:** Jab current inner Observable active ho, tab new outer values ko ignore karta hai.

- Current inner active hone par new values ignore hoti hain.
- Current inner complete hone ke baad next outer value accept hoti hai.
- Previous inner cancel nahi hota.

### Example 1: Basic

```ts
of(1, 2, 3, 4).pipe(
  exhaustMap(data =>
    interval(1000).pipe(
      take(2),
      map(count => `Outer: ${data}, Inner: ${count}`)
    )
  )
).subscribe(console.log);
```

**Output:**

```text
Outer: 1, Inner: 0
Outer: 1, Inner: 1
```

**Understand:**

- Outer `of()` synchronously 1, 2, 3, 4 emit karta hai.
- First inner Observable active ho jaata hai.
- 2, 3, 4 ignore ho jaate hain.
- First inner complete hone ke baad outer stream bhi complete ho chuki hoti hai.

### Flattening Operators Comparison

| Operator | Behaviour |
|---|---|
| switchMap | Previous cancel, latest accept |
| mergeMap | All accept, parallel |
| concatMap | All accept, sequential |
| exhaustMap | Current active ho toh new values ignore |

### Use Case: Prevent multiple login requests

```ts
this.loginClicks$.pipe(
  exhaustMap(() =>
    this.http.post('/api/login', this.loginData)
  )
).subscribe();
```

Jab tak login API ka response nahi aata, additional clicks ignore honge.

---

## 26. mergeScan()

**Meaning:** `mergeScan()` running accumulator maintain karta hai aur accumulator callback se Observable return karta hai.

- Previous accumulated value maintain karta hai.
- Har new value par accumulator function execute karta hai.
- Inner Observable return karta hai.
- Default concurrency `Infinity` hoti hai, isliye asynchronous inner Observables parallel execute ho sakte hain.

### Syntax

```ts
mergeScan(
  (acc, value) => innerObservable,
  initialValue
)
```

### Example 1: Basic

```ts
of(1, 2, 3).pipe(
  mergeScan((acc, value) => of(acc + value), 0)
).subscribe(console.log);
```

**Output:**

```text
1
3
6
```

**Understand:**

- Initial value = 0
- 0 + 1 = 1
- 1 + 2 = 3
- 3 + 3 = 6

### Example 2: Initial value 100

```ts
of(5, 10, 15).pipe(
  mergeScan((acc, value) => of(acc + value), 100)
).subscribe(console.log);
```

**Output:**

```text
105
115
130
```

**Understand:**

- Initial value = 100
- 100 + 5 = 105
- 105 + 10 = 115
- 115 + 15 = 130

**Important:** Callback ko Observable return karna hota hai.

---

## 27. scan()

**Meaning:** `scan()` running accumulator maintain karta hai aur har step ka updated result emit karta hai.

### Example 1: Basic

```ts
of(1, 2, 3, 4, 5).pipe(
  scan((acc, value) => acc + value, 0)
).subscribe(console.log);
```

**Output:**

```text
1
3
6
10
15
```

**Understand:**

- Initial value = 0
- 0 + 1 = 1
- 1 + 2 = 3
- 3 + 3 = 6
- 6 + 4 = 10
- 10 + 5 = 15

### Example 2: Initial value 5

```ts
of(10, 20, 30).pipe(
  scan((acc, value) => acc + value, 5)
).subscribe(console.log);
```

**Output:**

```text
15
35
65
```

### scan() vs reduce()

| scan() | reduce() |
|---|---|
| Har step ka result emit karta hai | Sirf final result emit karta hai |
| Streaming ke liye useful | Final calculation ke liye useful |
| Complete hone ka wait nahi karta | Complete hone ka wait karta hai |

### scan() vs mergeScan()

| scan() | mergeScan() |
|---|---|
| Normal value return karta hai | Observable return karta hai |
| Synchronous accumulator | Observable-based accumulator |
| Inner Observable flatten nahi karta | Inner Observable flatten karta hai |

---

## 28. expand()

**Meaning:** `expand()` har emitted value ko dobara projection function mein pass karta hai. Is tarah recursively new values generate hoti hain.

### Example 1: Multiply by 2

```ts
of(1).pipe(
  expand(value => of(value * 2)),
  take(5)
).subscribe(console.log);
```

**Output:**

```text
1
2
4
8
16
```

**Understand:**

- 1 se 2 generate hua.
- 2 se 4 generate hua.
- 4 se 8 generate hua.
- 8 se 16 generate hua.
- `take(5)` ke baad stream complete ho gayi.

### Example 2: Add 3

```ts
of(2).pipe(
  expand(value => of(value + 3)),
  take(4)
).subscribe(console.log);
```

**Output:**

```text
2
5
8
11
```

**Use Case:** Recursive pagination, hierarchical data processing aur recursive API calls.

---

## 29. switchAll(), mergeAll(), concatAll()

**Meaning:** Ye operators higher-order Observable ko flatten karte hain.

Higher-order Observable ka matlab: Observable jo doosre Observables emit karta hai.

### Example: Higher-order Observable

```ts
const outer$ = of(
  of(1, 2, 3),
  of(4, 5, 6),
  of(7, 8, 9)
);
```

### 1. switchAll()

- Latest inner Observable ko subscribe karta hai.
- Previous inner Observable ko unsubscribe kar deta hai.

```ts
const outer$ = of(
  of(1, 2, 3).pipe(delay(1000)),
  of(4, 5, 6).pipe(delay(1000)),
  of(7, 8, 9).pipe(delay(1000))
);

outer$.pipe(
  switchAll()
).subscribe(console.log);
```

**Output:**

```text
7
8
9
```

**Understand:**

- Outer Observable synchronously teeno inner Observables emit karta hai.
- First inner cancel hota hai.
- Second inner cancel hota hai.
- Sirf third inner active rehta hai.
- 1 second baad `7, 8, 9` emit hote hain.

**Important:** Agar inner Observables synchronous `of(1,2,3)` hon aur unmein delay na ho, toh har inner complete hone ke baad next inner aayega. Is case mein output 1 se 9 tak hoga.

### 2. mergeAll()

- Saare inner Observables ko parallel subscribe karta hai.
- Previous inner Observable cancel nahi hota.
- Values emission timing ke according aati hain.

```ts
const outer$ = of(
  of(1, 2, 3).pipe(delay(1000)),
  of(4, 5, 6).pipe(delay(1000)),
  of(7, 8, 9).pipe(delay(1000))
);

outer$.pipe(
  mergeAll()
).subscribe(console.log);
```

**Output:**

```text
1
2
3
4
5
6
7
8
9
```

**Understand:** Teeno inner Observables parallel subscribe hote hain. Same delay hone ke kaaran values approximately ek saath emit hoti hain.

### 3. concatAll()

- Inner Observables ko one by one subscribe karta hai.
- Previous Observable complete hone ka wait karta hai.
- Next Observable queue mein wait karta hai.

```ts
const outer$ = of(
  of(1, 2, 3).pipe(delay(1000)),
  of(4, 5, 6).pipe(delay(1000)),
  of(7, 8, 9).pipe(delay(1000))
);

outer$.pipe(
  concatAll()
).subscribe(console.log);
```

**Output:**

```text
// First inner complete
1
2
3

// Second inner complete
4
5
6

// Third inner complete
7
8
9
```

**Understand:** Har inner Observable sequentially execute hota hai. Har inner ke beech approximately 1 second ka delay hota hai.

### Quick Comparison

| Operator | Behaviour |
|---|---|
| switchAll() | Previous cancel, latest active |
| mergeAll() | All inner Observables parallel |
| concatAll() | All inner Observables sequential |


## 30. Race
  - race() multiple Observables ke beech competition karwata hai.
  - Jo Observable sabse pehle value emit karta hai, race() usi Observable ko select karta hai. Baaki Observables unsubscribe ho jaate hain.
```ts
    race(
  of(10, 20, 30),
  of(100, 200, 300)
).subscribe(console.log);

o/p 10,20,30
```

## 31. Starwith
  - startWith() Observable ke actual values emit hone se pehle ek ya multiple initial values emit karta hai.
  - Simple meaning: Stream start hote hi default value emit karna.
  ```ts
      of(10, 20, 30).pipe(
      startWith(1, 2, 3)
    ).subscribe(console.log);
    o/p: 1,2,3,10,20,30


    this.users$ = this.http.get('/api/users').pipe(
      map(users => ({ loading: false, users })),
      startWith({ loading: true, users: [] })
      );
  ```
## 32. combineLatestWith
  - combineLatestWith() works like combineLatest(), but it is used as a pipeable operator.
  - It combines the latest values from the source Observable and other Observables.
  
# Error Handling & Utility
## 33. catchError
```ts

throwError(() => new Error('API Failed')).pipe(
  catchError(error => {
    console.log('Error:', error.message);
    return of('Fallback Data');
  })
).subscribe({
  next: value => console.log(value),
  error: err => console.log('Subscribe Error:', err.message),
  complete: () => console.log('Completed')
});
```
# Phase 7 – RxJS Error Handling & Utility Operators

This phase covers RxJS operators 66–77 with Hinglish explanations, TypeScript examples, expected outputs, and Angular use cases.

> Import examples use modern RxJS syntax. Import the operators and creation functions from `rxjs` unless otherwise noted.

---

## 34. `catchError()`

`catchError()` Observable ke error ko handle karta hai aur error ke badle ek alternative Observable return kar sakta hai.

**Simple meaning:** Observable mein error aaye toh usko catch karke fallback data ya alternative Observable execute karna.

### 1. Basic example

```ts
import { of, throwError, catchError } from 'rxjs';

throwError(() => new Error('API Failed')).pipe(
  catchError(error => {
    console.log('Error:', error.message);
    return of('Fallback Data');
  })
).subscribe({
  next: value => console.log(value),
  error: err => console.log('Subscribe Error:', err.message),
  complete: () => console.log('Completed')
});
```

**Output:**

```text
Error: API Failed
Fallback Data
Completed
```

### 2. Step-by-step execution

1. `throwError()` error emit karta hai.
2. Original Observable error ke saath terminate ho jata hai.
3. `catchError()` error receive karta hai.
4. `catchError()` `of('Fallback Data')` return karta hai.
5. Returned Observable subscribe hota hai.
6. Fallback value emit hoti hai aur stream complete hoti hai.

**Important:** `catchError()` original Observable ko resume nahi karta. Ye original Observable ki jagah returned Observable execute karta hai.

### 3. Different return Observables

```ts
// Fallback value
catchError(error => of([]))

// Complete without emitting
catchError(error => EMPTY)

// Throw the error again
catchError(error => throwError(() => error))

// Use an alternative API
catchError(error => this.apiService.getBackupData())
```

| Return | Behaviour |
|---|---|
| `of(data)` | Fallback value emit karta hai, phir complete |
| `EMPTY` | Without value complete karta hai |
| `throwError()` | Error dobara throw karta hai |
| Another API Observable | Alternative API execute karta hai |

### 4. Angular practical example

```ts
this.http.get<User[]>('/api/users').pipe(
  catchError(error => {
    console.error('API Error:', error);
    return of([]);
  })
).subscribe(users => {
  console.log(users);
});
```

Agar API fail hui toh subscriber ko empty array milega.

### 5. Important: `catchError()` placement

```ts
this.searchControl.valueChanges.pipe(
  switchMap(search =>
    this.http.get(`/api/users?q=${search}`).pipe(
      catchError(error => {
        console.log('API Failed');
        return of([]);
      })
    )
  )
).subscribe(console.log);
```

Yahan `catchError()` inner Observable ke andar hai.

Benefit: Ek API request fail hone par bhi outer `valueChanges` stream alive rahegi. User next search kar sakta hai.

Agar `catchError()` ko `switchMap()` ke bahar lagate hain, toh outer stream fallback Observable complete hone ke baad complete ho sakti hai.

---

## 67. `retry()` and `retryWhen()` – Legacy Pattern

### A. `retry()`

`retry()` Observable mein error aane par usko dobara subscribe karta hai.

**Simple meaning:** Request fail ho toh automatically dobara try karna.

### 1. Basic example

```ts
import { Observable, retry } from 'rxjs';

let count = 0;

const api$ = new Observable<string>(observer => {
  count++;

  console.log('API Attempt:', count);

  if (count < 3) {
    observer.error('API Failed');
  } else {
    observer.next('API Success');
    observer.complete();
  }
});

api$.pipe(
  retry(2)
).subscribe({
  next: console.log,
  error: console.log,
  complete: () => console.log('Completed')
});
```

**Output:**

```text
API Attempt: 1
API Attempt: 2
API Attempt: 3
API Success
Completed
```

### 2. `retry(2)` ka meaning

`retry(2)` means maximum 2 retries after the original attempt.

- First attempt = original subscription
- Second attempt = first retry
- Third attempt = second retry

Total maximum attempts = 3.

| Operator | Maximum total attempts |
|---|---:|
| `retry(1)` | 2 |
| `retry(2)` | 3 |
| `retry(3)` | 4 |

Retry sirf error par hota hai. Successful completion ke baad retry nahi hota.

### 3. Retry with delay

Modern RxJS mein `retry()` config object ke saath delay bhi de sakta hai.

```ts
import { retry } from 'rxjs';

this.http.get('/api/users').pipe(
  retry({
    count: 2,
    delay: 1000
  })
).subscribe(console.log);
```

Har failed attempt ke baad 1 second wait karke retry hoga. `count: 2` ka matlab original attempt ke alawa maximum 2 retries.

### B. `retryWhen()` – Legacy pattern

`retryWhen()` retry ko ek notifier Observable ke through control karta tha.

**Note:** `retryWhen()` RxJS 7 mein available hai, lekin RxJS 7.8 se deprecated hai. New code mein `retry({ count, delay })` prefer karo.

### 1. Basic example

```ts
import { Observable, retryWhen, delay, take } from 'rxjs';

let count = 0;

const api$ = new Observable<string>(observer => {
  count++;
  console.log('Attempt:', count);

  observer.error('Failed');
});

api$.pipe(
  retryWhen(errors =>
    errors.pipe(
      delay(1000),
      // limit by take
      take(2)
    )
  )
).subscribe({
  next: console.log,
  error: err => console.log('Final Error:', err),
  complete: () => console.log('Completed')
});
```

**Output:**

```text
Attempt: 1
Attempt: 2
Attempt: 3
Completed
```

`take(2)` notifier ko do error notifications ke baad complete karta hai. Is pattern mein notifier complete hone par retryWhen output bhi complete ho jata hai; original error subscriber tak forward nahi hota.

### 2. `retry()` vs `retryWhen()`

| `retry()` | `retryWhen()` |
|---|---|
| Simple retry count | Custom notifier ke through retry control |
| Modern config mein delay support | Custom delay/conditions possible |
| New code ke liye preferred | Legacy/deprecated pattern |

---

## 68. `timeout()`

`timeout()` specified time ke andar Observable se emission na aane par error emit karta hai.

**Simple meaning:** Itna wait karo; time par value nahi aayi toh timeout error.

### 1. Basic example

```ts
import { of, timeout, delay } from 'rxjs';

of('Data').pipe(
  delay(3000),
  timeout(2000)
).subscribe({
  next: console.log,
  error: err => console.log('Error:', err.name)
});
```

**Output (after about 2 seconds):**

```text
Error: TimeoutError
```

Reason:
- Value 3 seconds baad aani thi.
- Timeout limit 2 seconds hai.
- Isliye `TimeoutError` aata hai.

### 2. Successful timeout example

```ts
of('Data').pipe(
  delay(1000),
  timeout(2000)
).subscribe(console.log);
```

**Output (after about 1 second):**

```text
Data
```

Value timeout limit ke andar aa gayi.

### 3. `timeout()` with fallback

```ts
import { of, timeout, delay } from 'rxjs';

of('Server Data').pipe(
  delay(3000),
  timeout({
    first: 2000,
    each:600,
    with: () => of('Fallback Data')
  })
).subscribe(console.log);
```

**Output (after about 2 seconds):**

```text
Fallback Data
```

`with` callback timeout hone par alternative Observable return karta hai.

### 4. Angular practical example

```ts
this.http.get('/api/users').pipe(
  timeout(5000),
  catchError(error => {
    if (error.name === 'TimeoutError') {
      console.log('Request took too long');
    }

    return of([]);
  })
).subscribe(console.log);
```

HTTP request se 5 seconds tak first response nahi aaya toh timeout error handle hoga.

---

## 69. `finalize()`

`finalize()` Observable terminate hone par callback execute karta hai.

Ye callback in cases mein execute hota hai:

1. Observable complete ho.
2. Observable error de.
3. Subscription unsubscribe ho.

**Simple meaning:** Cleanup code execute karna, chahe stream complete ho, error de, ya unsubscribe ho.

### 1. Successful completion

```ts
import { of, finalize } from 'rxjs';

of(10, 20, 30).pipe(
  finalize(() => console.log('Finalize Called'))
).subscribe({
  next: console.log,
  complete: () => console.log('Completed')
});
```

**Output:**

```text
10
20
30
Completed
Finalize Called
```

### 2. Error case

```ts
import { throwError, finalize } from 'rxjs';

throwError(() => new Error('Failed')).pipe(
  finalize(() => console.log('Finalize Called'))
).subscribe({
  error: err => console.log(err.message)
});
```

**Output:**

```text
Failed
Finalize Called
```

### 3. Unsubscribe case

```ts
import { interval, finalize } from 'rxjs';

const sub = interval(1000).pipe(
  finalize(() => console.log('Cleanup'))
).subscribe(console.log);

setTimeout(() => {
  sub.unsubscribe();
}, 2500);
```

**Output (approximately):**

```text
0
1
Cleanup
```

At around 2.5 seconds subscription unsubscribe hoti hai, so `finalize()` executes. The interval's next value at 3 seconds is not emitted.

### 4. Angular practical example – Loading indicator

```ts
this.loading = true;

this.http.get('/api/users').pipe(
  finalize(() => {
    this.loading = false;
  })
).subscribe({
  next: users => this.users = users,
  error: error => console.error(error)
});
```

Success aur error dono cases mein loading false ho jayega.

### 5. `tap()` vs `finalize()`

| `tap()` | `finalize()` |
|---|---|
| `next`, `error`, `complete` notifications observe kar sakta hai | Termination/unsubscription par callback |
| Har emitted value par callback possible | Normally once per subscription |
| Stream ke beech side effects | Cleanup logic |

---

## 70. `tap()`

`tap()` Observable ke emitted values ya lifecycle notifications ko observe karne ke liye use hota hai, without changing the values.

**Simple meaning:** Debugging, logging, analytics ya side effects perform karna, bina stream data transform kiye.

### 1. Basic example

```ts
import { of, tap, map } from 'rxjs';

of(10, 20, 30).pipe(
  tap(value => console.log('Before map:', value)),
  map(value => value * 2),
  tap(value => console.log('After map:', value))
).subscribe(console.log);
```

**Output:**

```text
Before map: 10
After map: 20
20
Before map: 20
After map: 40
40
Before map: 30
After map: 60
60
```

### 2. `tap()` does not modify values

```ts
of(1, 2, 3).pipe(
  tap(value => value * 10)
).subscribe(console.log);
```

**Output:**

```text
1
2
3
```

Why? `tap()` returned expression ko stream mein forward nahi karta. Side effect perform karta hai; transformation ke liye `map()` use karo.

### 3. `tap()` with lifecycle callbacks

```ts
of(10, 20).pipe(
  tap({
    next: value => console.log('Next:', value),
    error: error => console.log('Error:', error),
    complete: () => console.log('Source completed')
  })
).subscribe(console.log);
```

**Output:**

```text
Next: 10
10
Next: 20
20
Source completed
```

### 4. Angular practical example

```ts
this.http.get('/api/users').pipe(
  tap(users => {
    console.log('API response:', users);
  }),
  map(users => users.filter(user => user.isActive))
).subscribe(activeUsers => {
  console.log(activeUsers);
});
```

`tap()` response log karta hai. `map()` active users filter karta hai.

---

## 71. `delay()`

`delay()` Observable ke emitted values ko specified time ke liye delay karta hai.

**Simple meaning:** Values ko late emit karna.

### 1. Basic example

```ts
import { of, delay } from 'rxjs';

of(10, 20, 30).pipe(
  delay(2000)
).subscribe(console.log);
```

**Output (after about 2 seconds):**

```text
10
20
30
```

Values same hain, bas 2 seconds delay se emit hoti hain.

### 2. `interval()` with delay

```ts
import { interval, delay, take } from 'rxjs';

interval(1000).pipe(
  take(3),
  delay(2000)
).subscribe(console.log);
```

**Output:**

```text
0  // about 3 seconds
1  // about 3 seconds
2  // about 4 seconds
```

Explanation:
- `interval(1000)` emits at approximately 1s, 2s, 3s.
- `delay(2000)` har notification ko 2 seconds shift karta hai.
- So outputs approximately 3s, 4s, 5s par aate hain.

### 3. Angular practical example

```ts
this.http.get('/api/users').pipe(
  delay(1000)
).subscribe(console.log);
```

Response ko UI mein process karne se pehle 1 second delay karta hai. Usually production API mein artificial delay avoid karna chahiye; testing/demo mein useful ho sakta hai.

---

## 72. `delayWhen()`

`delayWhen()` har source value ko tab tak delay karta hai jab tak us value ke liye banaya gaya duration Observable emit na kar de or complete na ho.

**Simple meaning:** Har value ka delay alag Observable decide karega.

### 1. Basic example

```ts
import { of, delayWhen, timer } from 'rxjs';

of('A', 'B', 'C').pipe(
  delayWhen(value => timer(2000))
).subscribe(console.log);
```

**Output (approximately after 2 seconds):**

```text
A
B
C
```

All values synchronous source se aayi hain. Har value ke liye 2-second duration timer create hota hai, so they become eligible around the same time.

### 2. Different delay for each value

```ts
import { of, delayWhen, timer } from 'rxjs';

of(1, 2, 3).pipe(
  delayWhen(value => timer(value * 1000))
).subscribe(console.log);
```

**Output:**

```text
1  // about 1 second
2  // about 2 seconds
3  // about 3 seconds
```

Har value ka delay uski value ke according decide hota hai.

### 3. `delay()` vs `delayWhen()`

| `delay()` | `delayWhen()` |
|---|---|
| Fixed time delay | Duration Observable controls delay |
| Example: `delay(2000)` | Example: `delayWhen(v => timer(v * 1000))` |
| Same delay for all values | Different delay possible for each value |

---

## 73. `observeOn()` and `subscribeOn()`

Dono scheduling se related operators hain, but dono ka purpose different hai.

### A. `observeOn()`

`observeOn()` downstream notifications (`next`, `error`, `complete`) ko given Scheduler par deliver karta hai.

**Simple meaning:** Values subscriber tak kis scheduler par pahunchengi, woh control karta hai.

### 1. Basic example

```ts
import { of, observeOn, asyncScheduler } from 'rxjs';

console.log('Start');

of(1, 2, 3).pipe(
  observeOn(asyncScheduler)
).subscribe(console.log);

console.log('End');
```

**Output:**

```text
Start
End
1
2
3
```

`asyncScheduler` notifications ko asynchronously schedule karta hai, so `End` pehle print hota hai.

### B. `subscribeOn()`

`subscribeOn()` source Observable ki subscription/scheduled execution ko given Scheduler par schedule karta hai.

**Simple meaning:** Source subscription kab aur kis scheduler par start hogi, woh control karta hai.

### 2. Basic example

```ts
import { of, subscribeOn, asyncScheduler } from 'rxjs';

console.log('Start');

of(1, 2, 3).pipe(
  subscribeOn(asyncScheduler)
).subscribe(console.log);

console.log('End');
```

**Output:**

```text
Start
End
1
2
3
```

Here source subscription itself is scheduled asynchronously.

### 3. Difference

| `observeOn()` | `subscribeOn()` |
|---|---|
| Downstream notifications schedule karta hai | Source subscription schedule karta hai |
| `next/error/complete` delivery affect karta hai | Source execution start hone ka schedule affect karta hai |
| Notification delivery point par effect | Subscription start par effect |

### 4. Important note

JavaScript/RxJS schedulers ko actual threading mat samajhna. `asyncScheduler` browser/Node event-loop scheduling use karta hai; ye automatically separate background thread create nahi karta.

---

## 74. `materialize()` and `dematerialize()`

Ye operators Observable notifications ko normal values mein convert aur wapas notifications mein convert karte hain.

Observable ke 3 main notifications:

- `next`
- `error`
- `complete`

### A. `materialize()`

`materialize()` notifications ko `Notification` objects ke form mein emit karta hai.

### 1. Basic example

```ts
import { of, materialize } from 'rxjs';

of(10, 20).pipe(
  materialize()
).subscribe(notification => {
  console.log(
    notification.kind,
    notification.value
  );
});
```

**Output:**

```text
N 10
N 20
C undefined
```

Meaning:
- `N` = Next notification
- `C` = Complete notification
- `E` = Error notification

### 2. Error example

```ts
import { throwError, materialize } from 'rxjs';

throwError(() => new Error('Failed')).pipe(
  materialize()
).subscribe(notification => {
  console.log(notification.kind);
});
```

**Output:**

```text
E
C
```

Error notification ab normal `next` value ke form mein emit hoti hai, and materialized stream then completes.

### B. `dematerialize()`

`dematerialize()` Notification objects ko wapas actual Observable notifications mein convert karta hai.

### 3. Basic example

```ts
import { of, materialize, dematerialize } from 'rxjs';

of(10, 20).pipe(
  materialize(),
  dematerialize()
).subscribe({
  next: console.log,
  complete: () => console.log('Completed')
});
```

**Output:**

```text
10
20
Completed
```

### 4. Difference

| `materialize()` | `dematerialize()` |
|---|---|
| Notifications ko values banata hai | Notification values ko actual notifications banata hai |
| `next/error/complete` ko represent karta hai | Represented notifications ko restore karta hai |

---

## 75. `toArray()`

`toArray()` Observable se aane wali saari values collect karke ek array emit karta hai, jab source complete hota hai.

**Simple meaning:** Individual values ko collect karke completion par single array return karna.

### 1. Basic example

```ts
import { of, toArray } from 'rxjs';

of(10, 20, 30).pipe(
  toArray()
).subscribe(console.log);
```

**Output:**

```text
[10, 20, 30]
```

### 2. With interval

```ts
import { interval, take, toArray } from 'rxjs';

interval(1000).pipe(
  take(4),
  toArray()
).subscribe(console.log);
```

**Output (after about 4 seconds):**

```text
[0, 1, 2, 3]
```

`toArray()` completion ka wait karta hai. Isliye infinite Observable par `toArray()` kabhi array emit nahi karega unless source ko limit/complete kiya jaye.

### 3. Angular practical example

```ts
this.http.get<User[]>('/api/users').pipe(
  mergeMap(users => from(users)),
  filter(user => user.isActive),
  toArray()
).subscribe(activeUsers => {
  console.log(activeUsers);
});

# yaha per only 2 stream saath me run hogi
import { from } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

from([1, 2, 3, 4, 5]).pipe(
  mergeMap(
    value => this.http.get(`/api/users/${value}`),
    2
  )
).subscribe(console.log);
```

Active users ko ek array mein collect karta hai.

---

## 76. `defaultIfEmpty()`

`defaultIfEmpty()` tab default value emit karta hai jab source Observable complete ho jaye **without emitting any value**.

**Simple meaning:** Observable empty ho toh default value provide karna.

### 1. Basic example

```ts
import { EMPTY, defaultIfEmpty } from 'rxjs';

EMPTY.pipe(
  defaultIfEmpty('No Data Found')
).subscribe(console.log);
```

**Output:**

```text
No Data Found
```

### 2. Source has values

```ts
import { of, defaultIfEmpty } from 'rxjs';

of(10, 20).pipe(
  defaultIfEmpty(100)
).subscribe(console.log);
```

**Output:**

```text
10
20
```

Default value emit nahi hoti because source already emitted values.

### 3. `filter()` practical example

```ts
of(1, 3, 5).pipe(
  filter(value => value % 2 === 0),
  defaultIfEmpty('No Even Number')
).subscribe(console.log);
```

**Output:**

```text
No Even Number
```

All values filter out ho gayi, so source completes without emitting. `defaultIfEmpty()` fallback emit karta hai.

### 4. Important difference: `defaultIfEmpty()` vs `catchError()`

| `defaultIfEmpty()` | `catchError()` |
|---|---|
| Source complete without values | Source errors |
| Empty completion handle karta hai | Error notification handle karta hai |
| Default value emit karta hai | Alternative Observable return karta hai |

---

## 77. `throwIfEmpty()`

`throwIfEmpty()` tab error throw karta hai jab source Observable complete ho jaye without emitting any value.

**Simple meaning:** Data empty hai toh error generate karo.

### 1. Basic example

```ts
import { EMPTY, throwIfEmpty } from 'rxjs';

EMPTY.pipe(
  throwIfEmpty(() => new Error('No Data Found'))
).subscribe({
  next: console.log,
  error: error => console.log('Error:', error.message),
  complete: () => console.log('Completed')
});
```

**Output:**

```text
Error: No Data Found
```

### 2. Source has values

```ts
import { of, throwIfEmpty } from 'rxjs';

of(10, 20).pipe(
  throwIfEmpty(() => new Error('No Data'))
).subscribe({
  next: console.log,
  error: console.log,
  complete: () => console.log('Completed')
});
```

**Output:**

```text
10
20
Completed
```

No error because source emitted values.

### 3. With filter

```ts
import { of, filter, throwIfEmpty } from 'rxjs';

of(1, 3, 5).pipe(
  filter(value => value % 2 === 0),
  throwIfEmpty(() => new Error('No Even Number Found'))
).subscribe({
  next: console.log,
  error: error => console.log(error.message)
});
```

**Output:**

```text
No Even Number Found
```

All values filter out ho gayi, so source completes without emitting. `throwIfEmpty()` error generate karta hai.

### 4. `defaultIfEmpty()` vs `throwIfEmpty()`

| `defaultIfEmpty()` | `throwIfEmpty()` |
|---|---|
| Empty source par default value emit | Empty source par error throw |
| Stream normally complete hoti hai | Stream error se terminate hoti hai |
| Fallback data chahiye | Empty result ko failure treat karna hai |

---

# Phase 7 – Quick Revision Table

| No. | Operator | Main purpose |
|---:|---|---|
| 66 | `catchError()` | Error handle karke alternative Observable return |
| 67 | `retry()` | Error par resubscribe |
| 67 | `retryWhen()` | Legacy custom retry notifier pattern |
| 68 | `timeout()` | Time limit ke andar emission na aaye toh error/fallback |
| 69 | `finalize()` | Complete, error, unsubscribe par cleanup |
| 70 | `tap()` | Side effects/logging without changing values |
| 71 | `delay()` | Fixed time ke liye notifications delay |
| 72 | `delayWhen()` | Per-value duration Observable se delay |
| 73 | `observeOn()` | Downstream notifications schedule |
| 73 | `subscribeOn()` | Source subscription schedule |
| 74 | `materialize()` | Notifications ko values mein convert |
| 74 | `dematerialize()` | Notification values ko actual notifications mein convert |
| 75 | `toArray()` | All values collect karke completion par array emit |
| 76 | `defaultIfEmpty()` | Empty completion par default value |
| 77 | `throwIfEmpty()` | Empty completion par error |

# Important Comparisons

## 1. `catchError()` vs `retry()`

- `catchError()` error ko handle karke alternative stream par switch karta hai.
- `retry()` failed source ko dobara subscribe karta hai.

## 2. `tap()` vs `map()`

- `tap()` side effect ke liye; emitted value change nahi karta.
- `map()` emitted value transform karta hai.

## 3. `finalize()` vs `tap({ complete })`

- `tap({ complete })` only normal completion par execute hota hai.
- `finalize()` completion, error, aur unsubscribe teeno cases mein execute hota hai.

## 4. `delay()` vs `delayWhen()`

- `delay()` fixed duration use karta hai.
- `delayWhen()` har value ke liye duration Observable use karta hai.

## 5. `defaultIfEmpty()` vs `throwIfEmpty()`

- `defaultIfEmpty()` empty result par fallback value deta hai.
- `throwIfEmpty()` empty result par error deta hai.

## 6. `observeOn()` vs `subscribeOn()`

- `observeOn()` notification delivery schedule karta hai.
- `subscribeOn()` source subscription schedule karta hai.

---

# Important Interview Points

1. `catchError()` original Observable ko resume nahi karta; returned Observable ko subscribe karta hai.
2. `retry(2)` means original attempt + 2 retries = maximum 3 attempts.
3. `retryWhen()` is a legacy/deprecated pattern in RxJS 7.8; prefer `retry({ count, delay })` for new code.
4. `timeout()` first emission ke liye ya configured gaps ke liye time limit set kar sakta hai.
5. `finalize()` unsubscribe par bhi execute hota hai.
6. `tap()` values ko transform nahi karta.
7. `delay()` notifications ko delay karta hai; source subscription ko necessarily delay nahi karta.
8. `delayWhen()` har value ke liye duration Observable use karta hai.
9. `observeOn()` downstream notification delivery ko schedule karta hai.
10. `subscribeOn()` source subscription ko schedule karta hai.
11. `materialize()` error/complete notifications ko Notification values mein represent karta hai.
12. `toArray()` source complete hone tak values buffer karta hai; infinite source par completion ke bina output nahi aayega.
13. `defaultIfEmpty()` only tab fallback deta hai jab source zero values ke saath complete ho.
14. `throwIfEmpty()` only tab error throw karta hai jab source zero values ke saath complete ho.

---

# Phase 7 – Practice Checklist

- [ ] 66. `catchError()`
- [ ] 67. `retry()` and legacy `retryWhen()`
- [ ] 68. `timeout()`
- [ ] 69. `finalize()`
- [ ] 70. `tap()`
- [ ] 71. `delay()`
- [ ] 72. `delayWhen()`
- [ ] 73. `observeOn()` and `subscribeOn()`
- [ ] 74. `materialize()` and `dematerialize()`
- [ ] 75. `toArray()`
- [ ] 76. `defaultIfEmpty()`
- [ ] 77. `throwIfEmpty()`

# 
  ### `queueScheduler`
  ```ts
    Ye tasks ko queue mein schedule karta hai aur current synchronous execution ke andar hi execute karta hai.

    import { queueScheduler } from 'rxjs';

    console.log('Start');
    
    queueScheduler.schedule(() => {
      console.log('Queue Task');
    });
    
    console.log('End');

  ```
  ### `asapScheduler`
  ```ts
    Ye task ko asynchronously schedule karta hai, timer-based scheduling use karta hai.
    import { asyncScheduler } from 'rxjs';

    console.log('Start');

    asyncScheduler.schedule(() => {
      console.log('Async Task');
    });

    console.log('End');
  ```
### `asyncScheduler`
  ```ts
    Ye current synchronous code complete hone ke baad task execute karta hai, generally microtask-like scheduling ke through.
    import { asapScheduler } from 'rxjs';

    console.log('Start');
    
    asapScheduler.schedule(() => {
      console.log('ASAP Task');
    });
    
    console.log('End');

    Kisi task ko 2 seconds baad execute karna.

      console.log('Start');
      asyncScheduler.schedule(() => {
        console.log('Execute after 2 seconds');
      }, 2000);
      
      console.log('End');
  ```
### `animationFrameScheduler`
  ```ts
    Ye browser ke next animation frame ke saath task schedule karta hai.
    import { animationFrameScheduler } from 'rxjs';

    console.log('Start');

    animationFrameScheduler.schedule(() => {
      console.log('Animation Frame Task');
    });

    console.log('End');
  ```
## `Memory Leaks in RxJS`

### `takeUntilDestroyed`

    ```ts
    private destroyRef = inject(DestroyRef);

     ngOnInit() {
      interval(1000).pipe(
        takeUntilDestroyed(this.destroyRef)
        ).subscribe(value => {
        console.log(value);
    });
  }
    ```

### `AsyncPipe – another solution`
  ```ts
    Agar Observable ka data template mein display karna hai, toh AsyncPipe useful hai.
      export class DashboardComponent {
            data$ = interval(1000);
          }
      
      <p>{{ data$ | async }}</p>

    Angular AsyncPipe:
        - Automatically subscribe karta hai.
        - New values par template update karta hai.
        - Component destroy hone par automatically unsubscribe karta hai.
  ```
  
### Flattening Operators Relationship

| Higher-order operator | Equivalent concept |
|---|---|
| switchMap() | map() + switchAll() |
| mergeMap() | map() + mergeAll() |
| concatMap() | map() + concatAll() |

---

## Subscription Management
  - Ismein hum Subscription, add(), unsubscribe(), nested subscriptions aur composite subscription management interview examples ke saath cover karenge.

  ```ts
      - Multiple observable
        export class DashboardComponent implements OnInit, OnDestroy {

        ngOnInit() {
          interval(1000).subscribe(console.log);

          interval(2000).subscribe(console.log);

          interval(3000).subscribe(console.log);
        }

        ngOnDestroy() {
          // How to unsubscribe all three?
        }
      }

      - Solution
        private subscription = new Subscription();

      ngOnInit() {

        const sub1 = interval(1000).subscribe(console.log);

        const sub2 = interval(2000).subscribe(console.log);

        const sub3 = interval(3000).subscribe(console.log);

        this.subscription.add(sub1);
        this.subscription.add(sub2);
        this.subscription.add(sub3);
      }

      ngOnDestroy() {
        this.subscription.unsubscribe();
      }
  ```

  ```text
    concepts coverd
      - TestScheduler
      - cold() vs hot()
      - expectObservable()
      - expectSubscriptions()
      - Marble symbols (-, |, #, ^, !)
      - take() testing
      - switchMap() cancellation testing
  ```

## Custom Operator
### `doubleValue()`
  ```ts
      function doubleValue() {
        return map((value: number) => value * 2);
      }

      of(1, 2, 3).pipe(
        doubleValue()
      ).subscribe(console.log);
  ```
### `filterEven`
  ```ts
      import { of, filter } from 'rxjs';

      function filterEven() {
        return filter((value: number) => value % 2 === 0);
      }

      of(1, 2, 3, 4, 5, 6).pipe(
        filterEven()
      ).subscribe(console.log);
  ```
### `Teardown & Unsubscription`

# RxJS Notes – Error Handling, Utility Operators & Advanced RxJS (Topics 66–89)

> Language: Simple Hinglish  
> Format: Meaning, short explanation, TypeScript example, expected output, and interview points.  
> Examples use RxJS 7+ style imports.

---

# Part 1 – Error Handling & Utility Operators (66–77)

## 66. `catchError()`

**Meaning:** Observable mein error aane par us error ko handle karke ek replacement Observable return karta hai.

**Syntax:**
```ts
catchError(error => replacementObservable)
```

**Example:**
```ts
import { of, throwError, catchError } from 'rxjs';

throwError(() => new Error('API failed')).pipe(
  catchError(error => {
    console.log(error.message);
    return of('Fallback data');
  })
).subscribe(console.log);
```

**Output:**
```text
API failed
Fallback data
```

**Understand:**
- Error aane par `catchError()` callback execute hota hai.
- Callback ko replacement Observable return karna hota hai.
- Original failed Observable automatically resume nahi hota.

**Angular use case:** API fail hone par fallback data ya user-friendly error message dena.

---

## 67. `retry()` and `retryWhen()` – Legacy Pattern

### `retry()`

**Meaning:** Error aane par source Observable ko dobara subscribe karta hai.

**Example:**
```ts
import { defer, of, retry, tap } from 'rxjs';

let attempts = 0;

defer(() => {
  attempts++;
  console.log('Attempt:', attempts);

  if (attempts < 3) {
    throw new Error('Temporary failure');
  }

  return of('Success');
}).pipe(
  retry(2)
).subscribe({
  next: console.log,
  error: error => console.log(error.message)
});
```

**Output:**
```text
Attempt: 1
Attempt: 2
Attempt: 3
Success
```

**Understand:**
- `retry(2)` = initial attempt + maximum 2 retries = total 3 attempts.
- Retry tabhi hota hai jab source error karta hai.
- `retry()` source ko resubscribe karta hai; isliye cold source/API request dobara execute ho sakti hai.

### `retryWhen()` – Legacy pattern

**Meaning:** Error ke baad retry kab karna hai, ye notifier Observable se control kar sakte hain.

**Example:**
```ts
import {
  defer, of, retryWhen, delay, take, tap
} from 'rxjs';

let attempts = 0;

defer(() => {
  attempts++;
  console.log('Attempt:', attempts);

  if (attempts < 3) {
    throw new Error('Temporary failure');
  }

  return of('Success');
}).pipe(
  retryWhen(errors =>
    errors.pipe(
      tap(() => console.log('Retrying after 1 second')),
      delay(1000),
      take(2)
    )
  )
).subscribe({
  next: console.log,
  error: error => console.log('Final error:', error.message)
});
```

**Understand:**
- `retryWhen()` errors ka Observable receive karta hai.
- Notifier jab next emit karta hai, retry trigger hota hai.
- Notifier complete ho jaye toh retry process complete ho sakta hai; notifier error kare toh final error propagate hota hai.
- Modern code mein common retry policies ke liye `retry({ count, delay })` prefer karo. `retryWhen()` ko legacy pattern ke roop mein samjho.

**Modern `retry()` configuration example:**
```ts
import { retry, timer } from 'rxjs';

source$.pipe(
  retry({
    count: 2,
    delay: (_error, retryCount) => timer(retryCount * 1000)
  })
);
```

---

## 68. `timeout()`

**Meaning:** Given time ke andar Observable se required notification nahi aayi toh timeout error emit karta hai.

**Example:**
```ts
import { of, timeout, catchError } from 'rxjs';

of('Response').pipe(
  timeout({ first: 2000 })
).subscribe({
  next: console.log,
  error: error => console.log(error.name)
});
```

**Output:**
```text
Response
```

**Timeout example:**
```ts
import { NEVER, timeout, catchError, of } from 'rxjs';

NEVER.pipe(
  timeout({ first: 2000 }),
  catchError(() => of('Request timed out'))
).subscribe(console.log);
```

**Output (after about 2 seconds):**
```text
Request timed out
```

**Understand:**
- `first` first value ke liye maximum wait time set karta hai.
- `each` consecutive values ke beech maximum gap set karta hai.
- Timeout error ko `catchError()` se handle kar sakte hain.

**Angular use case:** API response expected time ke andar na aaye toh timeout/fallback show karna.

---

## 69. `finalize()`

**Meaning:** Observable complete, error, ya manually unsubscribe hone par callback execute karta hai.

**Example:**
```ts
import { of, finalize } from 'rxjs';

of(1, 2, 3).pipe(
  finalize(() => console.log('Cleanup'))
).subscribe({
  next: console.log,
  complete: () => console.log('Completed')
});
```

**Output:**
```text
1
2
3
Completed
Cleanup
```

**Understand:**
- `complete` callback sirf successful completion par run hota hai.
- `finalize` completion, error, aur unsubscribe tino par run hota hai.
- Loading indicator reset karne ke liye useful.

**Angular use case:**
```ts
this.loading = true;

this.http.get('/api/users').pipe(
  finalize(() => this.loading = false)
).subscribe();
```

---

## 70. `tap()`

**Meaning:** Side effects perform karta hai, emitted value ko transform nahi karta.

**Example:**
```ts
import { of, tap, map } from 'rxjs';

of(10, 20).pipe(
  tap(value => console.log('Before map:', value)),
  map(value => value * 2),
  tap(value => console.log('After map:', value))
).subscribe(console.log);
```

**Output:**
```text
Before map: 10
After map: 20
20
Before map: 20
After map: 40
40
```

**Understand:**
- Logging, debugging, analytics jaise side effects ke liye.
- Value change karni ho toh `map()` use karo.
- `tap()` mein value return karne se stream value replace nahi hoti.

---

## 71. `delay()`

**Meaning:** Har emitted notification ko fixed duration ke liye delay karta hai.

**Example:**
```ts
import { of, delay } from 'rxjs';

console.log('Start');

of(1, 2, 3).pipe(
  delay(1000)
).subscribe({
  next: console.log,
  complete: () => console.log('Completed')
});

console.log('End');
```

**Output:**
```text
Start
End
// about 1 second later:
1
2
3
Completed
```

**Understand:**
- Source subscription immediately start ho sakti hai.
- Values aur completion notification delay hoti hain.
- `delay(1000)` values ke beech 1 second ka gap create nahi karta; notifications ko same duration se shift karta hai.

---

## 72. `delayWhen()`

**Meaning:** Har source value ke liye ek duration Observable decide karta hai. Jab duration Observable emit ya complete hota hai, corresponding value release hoti hai.

**Example:**
```ts
import { of, delayWhen, timer } from 'rxjs';

of('A', 'B', 'C').pipe(
  delayWhen((value, index) => timer((index + 1) * 1000))
).subscribe(console.log);
```

**Output (approximate):**
```text
A  // after 1 second
B  // after 2 seconds
C  // after 3 seconds
```

**Understand:**
- `delay()` fixed delay sab notifications par apply karta hai.
- `delayWhen()` har value ke liye dynamic duration Observable provide karta hai.
- Duration Observable ki first emission ya completion value ko release kar sakti hai.

---

## 73. `observeOn()` and `subscribeOn()`

### `observeOn()`

**Meaning:** Downstream notifications ko specified scheduler par deliver karata hai.

```ts
import { of, observeOn, asyncScheduler } from 'rxjs';

console.log('Start');

of(1, 2).pipe(
  observeOn(asyncScheduler)
).subscribe(console.log);

console.log('End');
```

**Output:**
```text
Start
End
1
2
```

### `subscribeOn()`

**Meaning:** Source Observable ki subscription ko specified scheduler par schedule karta hai.

```ts
import { of, subscribeOn, asyncScheduler } from 'rxjs';

console.log('Start');

of(1, 2).pipe(
  subscribeOn(asyncScheduler)
).subscribe(console.log);

console.log('End');
```

**Output:**
```text
Start
End
1
2
```

**Difference:**

| Operator | Main purpose |
|---|---|
| `observeOn()` | Downstream notifications reschedule |
| `subscribeOn()` | Source subscription reschedule |

**Interview point:** `observeOn()` notifications ko affect karta hai; `subscribeOn()` source subscription start ko schedule karta hai.

---

## 74. `materialize()` and `dematerialize()`

### `materialize()`

**Meaning:** `next`, `error`, aur `complete` notifications ko ordinary `Notification` values mein convert karta hai.

```ts
import { of, materialize } from 'rxjs';

of(10, 20).pipe(
  materialize()
).subscribe(notification => {
  console.log(notification.kind, notification.value);
});
```

**Output:**
```text
N 10
N 20
C undefined
```

Kinds:
- `N` = next
- `E` = error
- `C` = complete

### `dematerialize()`

**Meaning:** Notification objects ko wapas normal Observable notifications mein convert karta hai.

```ts
import { of, materialize, dematerialize } from 'rxjs';

of(10, 20).pipe(
  materialize(),
  dematerialize()
).subscribe({
  next: console.log,
  complete: () => console.log('Completed')
});
```

**Output:**
```text
10
20
Completed
```

**Use case:** Notifications ko data ki tarah inspect, transform, ya store karna.

---

## 75. `toArray()`

**Meaning:** Source ke saare emitted values collect karke completion par ek array emit karta hai.

**Example:**
```ts
import { of, toArray } from 'rxjs';

of(10, 20, 30).pipe(
  toArray()
).subscribe(console.log);
```

**Output:**
```text
[10, 20, 30]
```

**Important:**
- Array tabhi emit hota hai jab source complete hota hai.
- Agar source kabhi complete nahi hota, array emit nahi hoga.
- Large/infinite streams ke saath memory issue ho sakta hai.

---

## 76. `defaultIfEmpty()`

**Meaning:** Source complete ho jaye aur koi value emit na hui ho, toh default value emit karta hai.

**Example:**
```ts
import { EMPTY, defaultIfEmpty } from 'rxjs';

EMPTY.pipe(
  defaultIfEmpty('No data found')
).subscribe(console.log);
```

**Output:**
```text
No data found
```

**Non-empty example:**
```ts
import { of, defaultIfEmpty } from 'rxjs';

of(10).pipe(
  defaultIfEmpty(0)
).subscribe(console.log);
```

**Output:**
```text
10
```

**Understand:** Default value sirf tab emit hoti hai jab source empty complete ho.

---

## 77. `throwIfEmpty()`

**Meaning:** Source bina koi value emit kiye complete ho, toh error throw karta hai.

**Example:**
```ts
import { EMPTY, throwIfEmpty } from 'rxjs';

EMPTY.pipe(
  throwIfEmpty(() => new Error('No values received'))
).subscribe({
  next: console.log,
  error: error => console.log(error.message)
});
```

**Output:**
```text
No values received
```

**Difference:**

| `defaultIfEmpty()` | `throwIfEmpty()` |
|---|---|
| Default value emit karta hai | Error emit karta hai |
| Stream normally complete hoti hai | Stream error se terminate hoti hai |

---

# Part 2 – Phase 8: Advanced RxJS (78–89)

## 78. Higher-order Observables

**Meaning:** Aisa Observable jo values ke bajay other Observables emit karta hai, Higher-order Observable kehlata hai.

**Example:**
```ts
import { of, interval, take, map } from 'rxjs';

const higherOrder$ = of(1, 2).pipe(
  map(value =>
    interval(1000).pipe(
      take(2),
      map(count => value * 10 + count)
    )
  )
);
```

`higherOrder$` ke andar Observable values emit ho rahi hain, numbers directly nahi.

Flattening:
```ts
import { mergeAll } from 'rxjs';

higherOrder$.pipe(
  mergeAll()
).subscribe(console.log);
```

**Output (approximately):**
```text
10
20
11
21
```

Dono inner intervals concurrently run karte hain, isliye actual interleaving timing par depend karti hai.

---

## 79. Inner vs Outer Observable

**Outer Observable:** Inner Observables create/emit karta hai.  
**Inner Observable:** Actual values emit karta hai.

**Example:**
```ts
import { of, interval, take, map, mergeAll } from 'rxjs';

of(1, 2).pipe(
  map(value =>
    interval(1000).pipe(
      take(2),
      map(count => value * 10 + count)
    )
  ),
  mergeAll()
).subscribe(console.log);
```

**Understand:**
- `of(1, 2)` = Outer Observable.
- `interval(...)` = Inner Observable.
- `map()` inner Observable create karta hai, subscribe nahi karta.
- `mergeAll()` inner Observables ko subscribe karke values flatten karta hai.

**Important:** Outer complete hone ke baad bhi active inner Observables complete hone tak flattened result active reh sakta hai.

---

## 80. Flattening Strategies

Higher-order Observable ko flatten karne ke liye common operators:

| Operator | Behavior | Typical use |
|---|---|---|
| `mergeMap()` | Multiple inner streams concurrently | Independent requests |
| `concatMap()` | One at a time, order preserve | Sequential saves |
| `switchMap()` | New inner aate hi previous cancel | Search/autocomplete |
| `exhaustMap()` | Active inner ke dauran new outer values ignore | Prevent repeated submit |

**Examples:**
```ts
source$.pipe(
  mergeMap(value => apiCall(value))
);

source$.pipe(
  concatMap(value => apiCall(value))
);

source$.pipe(
  switchMap(value => apiCall(value))
);

source$.pipe(
  exhaustMap(value => apiCall(value))
);
```

**Remember:**
- `mergeMap` = Concurrent
- `concatMap` = Sequential
- `switchMap` = Latest wins
- `exhaustMap` = Ignore new values while busy

---

## 81. Backpressure Concepts

**Meaning:** Producer fast values emit kare aur consumer slow process kare, toh values ko control/buffer karne ki need hoti hai.

RxJS Observable mein Reactive Streams jaisa built-in demand-based backpressure protocol nahi hota. Isliye operators se rate/control strategy choose karte hain.

**Useful operators:**

```ts
source$.pipe(debounceTime(300));  // Quiet period ke baad latest
source$.pipe(throttleTime(1000)); // Time window mein first by default
source$.pipe(auditTime(1000));    // Window ke end par latest
source$.pipe(sampleTime(1000));   // Har interval par latest
source$.pipe(bufferTime(1000));   // Values ko time-based arrays mein collect
```

**Use case:** Search box typing, scroll events, resize events, high-frequency streams.

**Difference:**
- `debounceTime` waits for silence.
- `throttleTime` limits emissions during a time window.
- `auditTime` emits latest at end of active window.
- `sampleTime` periodically samples latest value.
- `bufferTime` groups values into arrays.

---

## 82. Concurrency Control

**Meaning:** Ek time par kitne inner Observables active ho sakte hain, ye limit karna.

**Example:**
```ts
import { from, mergeMap, timer, map } from 'rxjs';

from([1, 2, 3, 4, 5]).pipe(
  mergeMap(
    value => timer(1000).pipe(map(() => value)),
    2
  )
).subscribe(console.log);
```

**Understand:**
- `2` concurrency limit hai.
- Maximum 2 inner Observables ek time par active honge.
- Ek inner complete hone par queued next value process hogi.
- Output order necessarily input order jaisa nahi hota.

**Syntax:**
```ts
mergeMap(project, concurrent)
```

Default concurrency `Infinity` hoti hai.

---

## 83. Scheduling and Schedulers

**Meaning:** Scheduler control karta hai ki work kab aur kis execution context/order mein schedule hoga.

| Scheduler | General behavior |
|---|---|
| `queueScheduler` | Synchronous queue; nested tasks queued |
| `asapScheduler` | Current synchronous work ke baad, asap |
| `asyncScheduler` | Timer-based asynchronous scheduling |
| `animationFrameScheduler` | Next browser animation frame |

**Example – `queueScheduler`:**
```ts
import { queueScheduler } from 'rxjs';

console.log('Start');

queueScheduler.schedule(() => {
  console.log('Task 1');

  queueScheduler.schedule(() => {
    console.log('Task 3');
  });

  console.log('Task 2');
});

console.log('End');
```

**Output:**
```text
Start
Task 1
Task 2
Task 3
End
```

**Remember:** Scheduler timing/order ko influence karta hai. `observeOn()` notifications schedule karta hai; `subscribeOn()` subscription schedule karta hai.

---

## 84. Error Propagation

**Meaning:** Upstream Observable/operator ka error downstream tak propagate hota hai aur stream terminate karta hai, jab tak error handle na ho.

**Example:**
```ts
import { of, map, catchError } from 'rxjs';

of(1, 2, 3).pipe(
  map(value => {
    if (value === 2) {
      throw new Error('Invalid value');
    }
    return value;
  }),
  catchError(error => of(`Handled: ${error.message}`))
).subscribe({
  next: console.log,
  complete: () => console.log('Completed')
});
```

**Output:**
```text
1
Handled: Invalid value
Completed
```

**Important:**
- Error ke baad original stream ki later values emit nahi hoti.
- `catchError()` replacement Observable par switch karta hai.
- `retry()` source ko resubscribe karta hai.
- `catchError()` ka placement important hai; woh upstream errors catch karta hai.

---

## 85. Cancellation Propagation

**Meaning:** Subscription cancel karne par RxJS subscription chain mein teardown propagate karta hai.

**Example:**
```ts
import { interval, finalize } from 'rxjs';

const sub = interval(1000).pipe(
  finalize(() => console.log('Inner/source cleanup'))
).subscribe(console.log);

setTimeout(() => {
  sub.unsubscribe();
  console.log('Unsubscribed');
}, 3500);
```

**Output (approximate):**
```text
0
1
2
Inner/source cleanup
Unsubscribed
```

**Important:**
- `unsubscribe()` active work ko cancel/teardown karta hai.
- `finalize()` unsubscribe par bhi run hota hai.
- `switchMap()` new outer value aane par previous inner ko cancel karta hai.
- Angular `HttpClient` request unsubscribe karne par in-progress client request abort ho sakti hai; server-side work undo hone ki guarantee nahi.

---

## 86. Memory Leaks

**Meaning:** Unneeded subscriptions/resources active reh jaayein aur memory/resources hold karte rahein, toh memory leak ho sakta hai.

**Problem example:**
```ts
interval(1000).subscribe(console.log);
// Component destroy hone ke baad bhi subscription active reh sakti hai.
```

**Solution 1 – `takeUntil()`:**
```ts
import { Subject, interval, takeUntil } from 'rxjs';

class ExampleComponent {
  private destroy$ = new Subject<void>();

  start() {
    interval(1000).pipe(
      takeUntil(this.destroy$)
    ).subscribe(console.log);
  }

  destroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
```

**Important:** `takeUntil()` notifier ke `next()` par source stop karta hai. Sirf notifier `complete()` karna enough nahi.

**Solution 2 – Modern Angular:**
```ts
import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

class ExampleComponent {
  private destroyRef = inject(DestroyRef);

  start() {
    interval(1000).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(console.log);
  }
}
```

**Other options:** `AsyncPipe` automatically manages subscription lifecycle.

---

## 87. Subscription Management

**Meaning:** Multiple subscriptions ko track aur clean up karna.

**Using `Subscription.add()`:**
```ts
import { Subscription, interval } from 'rxjs';

const parent = new Subscription();

const sub1 = interval(1000).subscribe(console.log);
const sub2 = interval(2000).subscribe(console.log);

parent.add(sub1);
parent.add(sub2);

// Cleanup both child subscriptions:
parent.unsubscribe();
```

**Important methods:**

| Method/property | Purpose |
|---|---|
| `unsubscribe()` | Subscription cancel |
| `add(child)` | Child subscription parent ke saath manage |
| `remove(child)` | Child ko parent se detach; unsubscribe nahi karta |
| `closed` | Subscription closed hai ya nahi |

**Alternative:** Multiple streams ke liye shared `takeUntil(destroy$)` ya Angular `takeUntilDestroyed()` use kar sakte hain.

---

## 88. Marble Testing

**Meaning:** Marble diagrams se Observable ke emissions, timing, completion, errors aur subscriptions test karte hain.

**Symbols:**

| Symbol | Meaning |
|---|---|
| `-` | Time passage (run mode mein 1 frame) |
| `a`, `b` | Values |
| `|` | Complete |
| `#` | Error |
| `^` | Subscription point |
| `!` | Unsubscription point |

**Example:**
```ts
import { TestScheduler } from 'rxjs/testing';
import { map } from 'rxjs';

const testScheduler = new TestScheduler((actual, expected) => {
  expect(actual).toEqual(expected);
});

testScheduler.run(({ cold, expectObservable }) => {
  const source$ = cold('-a-b-c-|');

  const result$ = source$.pipe(
    map(value => value.toUpperCase())
  );

  expectObservable(result$).toBe('-A-B-C-|');
});
```

**Important helpers:**
- `cold()` – subscription par start hone wala test Observable.
- `hot()` – Test timeline par independently emit karta hai.
- `expectObservable()` – Output notifications verify karta hai.
- `expectSubscriptions()` – Subscription/unsubscription timing verify karta hai.

**Cold vs Hot:**
- Cold: Each subscription gets an independent execution.
- Hot: Subscribers ongoing timeline observe karte hain; late subscriber earlier emissions miss kar sakta hai.

---

## 89. Custom RxJS Operators

**Meaning:** Apni reusable Observable transformation/logic ko operator function ke roop mein create karna.

### Example 1 – Custom operator using `pipe()`

```ts
import { filter, map, pipe, of } from 'rxjs';

function evenDouble() {
  return pipe(
    filter((value: number) => value % 2 === 0),
    map(value => value * 2)
  );
}

of(1, 2, 3, 4, 5, 6).pipe(
  evenDouble()
).subscribe(console.log);
```

**Output:**
```text
4
8
12
```

### Example 2 – Parameterized operator

```ts
import { Observable, map } from 'rxjs';

function multiplyBy(factor: number) {
  return (source: Observable<number>) =>
    source.pipe(
      map(value => value * factor)
    );
}

of(1, 2, 3).pipe(
  multiplyBy(5)
).subscribe(console.log);
```

**Output:**
```text
5
10
15
```

### Example 3 – Generic operator using `tap()`

```ts
import { Observable, tap } from 'rxjs';

function debugOperator<T>() {
  return (source: Observable<T>) =>
    source.pipe(
      tap(value => console.log('Received:', value))
    );
}
```

**Understand:**
- `source` original Observable hai.
- `source.pipe(...)` new Observable chain return karta hai; source mutate nahi hota.
- `T` generic type hai, isliye operator different data types handle kar sakta hai.
- Existing operators se kaam ho toh unhe compose karna usually simpler aur safer hota hai.
- `new Observable()` tab use karo jab custom subscription/teardown behavior genuinely required ho.

---

# Quick Revision – Topics 66–89

| Topic | Main purpose |
|---|---|
| `catchError` | Error handle/replacement Observable |
| `retry` | Error par resubscribe |
| `retryWhen` | Notifier-controlled retry (legacy pattern) |
| `timeout` | Time limit |
| `finalize` | Cleanup on complete/error/unsubscribe |
| `tap` | Side effects |
| `delay` | Fixed notification delay |
| `delayWhen` | Per-value duration |
| `observeOn` | Reschedule notifications |
| `subscribeOn` | Reschedule source subscription |
| `materialize` | Notifications ko values banana |
| `dematerialize` | Notification values ko normal notifications banana |
| `toArray` | Values collect into array |
| `defaultIfEmpty` | Empty source par default value |
| `throwIfEmpty` | Empty source par error |
| Higher-order Observable | Observable emitting Observables |
| Inner vs Outer | Nested Observable structure |
| Flattening | Inner Observables ko subscribe/flatten |
| Backpressure | Fast emissions ko control/group |
| Concurrency | Active inner count limit |
| Schedulers | Work scheduling |
| Error propagation | Errors downstream travel/terminate |
| Cancellation | Unsubscribe/teardown propagation |
| Memory leaks | Unneeded active resources |
| Subscription management | Track and clean subscriptions |
| Marble testing | Virtual-time stream tests |
| Custom operators | Reusable stream logic |

## Important Interview Differences

1. `map()` transforms values; `filter()` selects values.
2. `tap()` side effects ke liye hai; value transform nahi karta.
3. `catchError()` replacement Observable par switch karta hai; original source resume nahi karta.
4. `retry(2)` means initial attempt + 2 retries.
5. `finalize()` complete, error aur unsubscribe tino par run hota hai.
6. `delay()` fixed delay; `delayWhen()` per-value duration.
7. `observeOn()` notifications reschedule; `subscribeOn()` source subscription reschedule.
8. `switchMap()` previous inner cancel; `concatMap()` sequential; `mergeMap()` concurrent; `exhaustMap()` busy hone par new values ignore.
9. `takeUntil()` notifier ke `next()` par source stop karta hai.
10. `expectObservable()` output check karta hai; `expectSubscriptions()` subscription timing.
11. `filter()` callback Boolean return karta hai; `map()` transformed value return karta hai.
12. `toArray()` ko source completion chahiye.



# Quick Revision

## Combination Operators

| Operator | Main Behaviour |
|---|---|
| combineLatest() | Every source ki latest value combine |
| withLatestFrom() | Main source emit kare tab latest secondary value combine |
| forkJoin() | All complete hone ke baad last values emit |
| zip() | Same index ki values combine |
| merge() | Multiple streams ko ek stream mein merge |

## Sharing Operators

| Operator | Main Behaviour |
|---|---|
| share() | Execution share, replay nahi |
| shareReplay(1) | Execution share + latest 1 value replay |
| refCount: true | Last subscriber unsubscribe → source disconnect |
| refCount: false | Source subscribers zero hone par bhi continue kar sakta hai |

## Creation Operators

| Operator | Main Behaviour |
|---|---|
| of() | Arguments ko individually emit |
| from() | Array, Promise, Iterable etc. ko Observable mein convert |
| fromEvent() | DOM events ko Observable mein convert |
| timer() | Delay ke baad emission |
| range() | Number sequence generate |
| defer() | Subscription ke time Observable create |
| throwError() | Error notification emit |
| EMPTY | Immediately complete, no value |
| NEVER | No value, no complete, no error |
| iif() | Condition ke basis par Observable select |
| generate() | Condition ke basis par sequence generate |

## Transformation Operators

| Operator | Main Behaviour |
|---|---|
| map() | Value transform |
| mapTo() | Fixed value return (deprecated) |
| pluck() | Object property extract (deprecated) |
| switchMap() | Previous inner cancel |
| mergeMap() | Parallel inner Observables |
| concatMap() | Sequential inner Observables |
| exhaustMap() | Active inner ke dauran new values ignore |
| mergeScan() | Observable-based accumulator |
| scan() | Running accumulator |
| expand() | Recursive value generation |
| switchAll() | Latest inner Observable |
| mergeAll() | All inner Observables parallel |
| concatAll() | All inner Observables sequential |

---

# Important Interview Differences

### 1. combineLatest vs withLatestFrom

- `combineLatest`: Kisi bhi source se new value aaye toh output.
- `withLatestFrom`: Sirf main source se new value aaye toh output.

### 2. forkJoin vs combineLatest

- `forkJoin`: All sources complete hone ka wait karta hai, last values emit karta hai.
- `combineLatest`: All sources ki first values ke baad har update par output deta hai.

### 3. zip vs combineLatest

- `zip`: Same position ki values combine karta hai.
- `combineLatest`: Latest available values combine karta hai.

### 4. mergeMap vs concatMap vs switchMap vs exhaustMap

- `switchMap`: Previous cancel.
- `mergeMap`: All parallel.
- `concatMap`: Sequential.
- `exhaustMap`: Active hone par new values ignore.

### 5. scan vs reduce

- `scan`: Har intermediate result emit.
- `reduce`: Sirf final result emit.

### 6. share vs shareReplay

- `share`: Previous values replay nahi hoti.
- `shareReplay`: Stored values new subscribers ko replay hoti hain.

### 7. map vs switchMap

- `map`: Normal transformation.
- `switchMap`: Inner Observable ko flatten karta hai aur previous inner ko cancel karta hai.

---

# Important Notes

1. `of()` synchronous hota hai.
2. `interval()` automatically complete nahi hota.
3. `timer(3000)` 3 seconds baad ek value emit karke complete hota hai.
4. `timer(3000, 1000)` 3 seconds baad start hota hai aur har second emit karta hai.
5. `from([1,2,3])` individual values emit karta hai.
6. `of([1,2,3])` complete array ko ek value ke roop mein emit karta hai.
7. `defer()` factory function har subscription par execute karta hai.
8. `map()` Observable ko automatically flatten nahi karta.
9. `switchMap()` previous inner Observable ko cancel karta hai.
10. `mergeMap()` previous inner Observable ko cancel nahi karta.
11. `concatMap()` next inner ke liye previous inner completion ka wait karta hai.
12. `exhaustMap()` active inner ke dauran new outer values ignore karta hai.
13. `shareReplay(1)` ka `1` buffer size hai, emission count nahi.
14. `take(3)` maximum 3 values emit karke complete karta hai.
15. `forkJoin()` ko output dene ke liye sabhi sources ka complete hona zaroori hai.
16. `combineLatest()` ko output dene ke liye sabhi sources ki first value zaroori hai.
17. `zip()` matching values available hone par output deta hai.
18. `EMPTY` immediately complete hota hai.
19. `NEVER` kabhi complete nahi hota.
20. `throwError()` error notification emit karta hai.

---

# End of Notes




---

# Quick Revision

| Operator | When does it emit? | Simple Meaning |
|---|---|---|
| combineLatest() | All sources emit once; then any source emits | Latest values combine |
| withLatestFrom() | Main source emits after secondary has emitted | Main stream drives output |
| forkJoin() | All sources complete | All last values combine |
| zip() | Matching position values available | First-first, second-second |
| merge() | Any source emits | All streams merge |
| share() | Shared source emits | One execution, no replay |
| shareReplay(1) | Shared source emits; late subscriber gets latest buffered value | One execution + replay |

---

# Important Differences

## combineLatest vs withLatestFrom vs zip

Suppose:

```ts
const a$ = of(1, 2, 3);
const b$ = of(10, 20, 30);
```

- **combineLatest:** Kisi bhi Observable ki new value par latest pair.
- **withLatestFrom:** Sirf main Observable ke emit karne par latest pair.
- **zip:** Matching position wali values ka pair.

## share vs shareReplay

| share() | shareReplay(1) |
|---|---|
| Source execution share karta hai | Source execution share karta hai |
| Previous values replay nahi karta | Latest value replay karta hai |
| Late subscriber ko future values milti hain | Late subscriber ko latest buffered value + future values milti hain |


---

**Important Tip:**

- `of()` synchronous values emit karta hai.
- `interval()` specified time interval ke baad asynchronous values emit karta hai.
- Same operator ka output source ki timing aur subscription order ke according change ho sakta hai.
#
```

private userSubject = new Subject<string>();
user$ = this.userSubject.asObservable();
this.user$.subscribe(console.log); // Allowed
this.user$.next('Ashish'); // Error: next() doesn't exist

----------------

Filtering operators covered
    Operator	                          Purpose
    filter()            Emits values matching a condition
    first()	                       First matching value
    last()	                       Last matching value
    take(n)	                         First N values
    takeLast(n)	                     Last N values
    skip(n)	                       Skips first N values
    skipLast(n)	                   Skips last N values
    takeWhile()	             Emits while condition is true
    skipWhile()	             Skips while condition is true
    takeUntil()	              Stops when notifier emits
    skipUntil()	              Starts when notifier emits
```

#
* Agar same HTTP result multiple subscribers ke beech share karna ho, toh shareReplay() use kar sakte hain. Isko hum Subjects & Multicasting phase mein deeply cover karenge.

* Important interview concept
    - Subject → New subscribers ko sirf future values milti hain.
    - BehaviorSubject → New subscribers ko latest stored value immediately milti hai.
    - ReplaySubject → New subscribers ko configured previous values bhi mil sakti hain.