# Unit 4, Hour 43: Full counting statistics

This is Hour 43 of Unit 4, Statistical mechanics and noise, and the third of the four reading hours of Part 9, Charge comes in lumps, which takes Hours 41 to 44 and closes with a review in Hour 45. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 42: Binomial shot noise](hour-42-binomial-shot-noise.md), and the next is [Hour 44: Quantum shot noise](hour-44-quantum-shot-noise.md).

## The question

What does the graininess of charge add to a current, and what can the counting statistics tell you about a conductor?

## The reading

This hour has no reading.

**Problem (full counting statistics).** At zero temperature a single channel with transmission $T$ at voltage $V$ gets $n = eVt/h$ attempts in time $t$. Take this as given until Unit 5.

1. Show that the cumulant generating function of the transferred count is $\ln \operatorname{E}[e^{\lambda N}] = n \ln(1 - T + T e^{\lambda})$.
2. Apply the Gärtner–Ellis theorem to $N/t$ as $t \to \infty$, and write the rate function $I(j)$ as a relative entropy between Bernoulli distributions. Compare it with the rate function of a Poisson process of the same mean.
3. Show that the third cumulant per attempt is $T(1 - T)(1 - 2T)$. Find its sign for $T < \tfrac12$ and for $T > \tfrac12$, and so the sign of the skewness of the transferred charge in each case.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-43-full-counting-statistics.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-43.md`. Neither file appears on the site.
