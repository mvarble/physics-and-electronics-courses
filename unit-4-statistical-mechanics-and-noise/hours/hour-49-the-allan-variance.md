# Unit 4, Hour 49: The Allan variance

This is Hour 49 of Unit 4, Statistical mechanics and noise, and the fourth of the four reading hours of Part 10, Long memory, and Allan's fix, which takes Hours 46 to 49 and closes with a review in Hour 50. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 48: The variance that doesn't converge](hour-48-the-variance-that-doesnt-converge.md), and the next is [Hour 50: Review of Part 10, Long memory, and Allan's fix](hour-50-review-of-part-10.md).

## The question

Where does $1/f$ noise come from, and how do you measure a process whose variance never converges?

## The reading

Read the chapters on the Allan variance and on power-law noise in Riley, *Handbook of Frequency Stability Analysis*, NIST Special Publication 1065 (2008), which is free from NIST.

**Problem (the Allan variance).** For a rate signal $y$ with one-sided spectrum $S_y(f)$, the Allan variance at averaging time $\tau$ is $\sigma^2(\tau) = \int_0^\infty S_y(f) \lvert H(f) \rvert^2 \, \mathrm{d}f$, with $\lvert H(f) \rvert^2 = 2 \sin^4(\pi f \tau)/(\pi f \tau)^2$.

1. Derive $\lvert H(f) \rvert^2$ from the definition $\sigma^2(\tau) = \tfrac12 \langle (\bar{y}_{k+1} - \bar{y}_k)^2 \rangle$, where $\bar{y}_k$ is the average of $y$ over the $k$-th window of length $\tau$.
2. Compute $\sigma^2(\tau)$ for white noise $S_y = h_0$, flicker noise $S_y = h_{-1}/f$ and random-walk noise $S_y = h_{-2}/f^2$, and show that the Allan deviation $\sigma(\tau)$ has slopes $-\tfrac12$, $0$ and $+\tfrac12$ on a log–log plot.
3. In the IEEE convention for gyros, flicker noise is written $S_\Omega(f) = B^2/(2\pi f)$. Show that the flat floor of the Allan deviation is then $B\sqrt{2 \ln 2/\pi} \approx 0.664B$.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-49-the-allan-variance.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-49.md`. Neither file appears on the site.
