---
title: Sequence width
---

Use the [`sequenceWidth` attribute](/attributes/#sequencewidth) to define the maximum width (in pixels) that a [sequence diagram](/examples/sequence/) should fit in by wrapping message labels and notes.

````md title="src/content/docs/example.md" "sequenceWidth=500"
```d2 sequenceWidth=500
layout: sequence

Alice -> Bob: What should I use to create diagrams in my Astro project?
Bob -> Alice: The Astro D2 integration
```
````

The above code block will be rendered as the following diagram with a maximum width of 500 pixels:

```d2 sequenceWidth=500
layout: sequence

Alice -> Bob: What should I use to create diagrams in my Astro project?
Bob -> Alice: The Astro D2 integration
```
