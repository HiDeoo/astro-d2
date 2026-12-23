---
title: Animate duration
---

Use the [`animateDuration` attribute](/attributes/#animateduration) with the [`animateInterval` attribute](/attributes/#animateinterval) to define the duration (in milliseconds) of each transition between boards.

````md title="src/content/docs/example.md" "animateDuration=500"
```d2 animateInterval=1000 animateDuration=500
Meooooooooowwww.style.opacity: 0.1

steps: {
  cat: {
    Meooooooooowwww.style.opacity: 1
  }
}
```
````

The above code block will be rendered as the following diagram with an animate interval of 1 second and transitions lasting 500 milliseconds:

```d2 animateInterval=1000 animateDuration=500
Meooooooooowwww.style.opacity: 0.1

steps: {
  cat: {
    Meooooooooowwww.style.opacity: 1
  }
}
```
