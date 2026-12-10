# Unit 4, Hour 42: Binomial shot noise

This is Hour 42 of Unit 4, Statistical mechanics and noise, and the second of the four reading hours of Part 9, Charge comes in lumps, which takes Hours 41 to 44 and closes with a review in Hour 45. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 41: Schottky's formula](hour-41-schottkys-formula.md), and the next is [Hour 43: Full counting statistics](hour-43-full-counting-statistics.md).

## The question

What does the graininess of charge add to a current, and what can the counting statistics tell you about a conductor?

## The reading

This hour has no reading.

**Problem (binomial shot noise).** A channel makes $n$ independent attempts to pass an electron, each succeeding with probability $T$. Unit 5 derives $T$ for a barrier. Let $N$ be the number transferred.

1. Show that the Fano factor $\operatorname{Var} N / \operatorname{E} N$ is $1 - T$.
2. Show that as $T \to 0$ with $nT$ fixed, $N$ converges in distribution to a Poisson variable, and the Fano factor tends to $1$, which is Schottky's case.
3. Explain in one sentence why a perfectly transmitting channel, $T = 1$, carries a current with no shot noise at all.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-42-binomial-shot-noise.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-42.md`. Neither file appears on the site.
