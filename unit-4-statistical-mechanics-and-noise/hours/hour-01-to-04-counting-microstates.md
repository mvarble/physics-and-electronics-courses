# Unit 4, Hours 1–4: Counting microstates

These are Hours 1 to 4 of Unit 4, Statistical mechanics and noise, the four reading hours of Part 1, Counting microstates. The review hour that closes the part is [Hour 5: Review of Part 1, Counting microstates](hour-05-review-of-part-1.md). The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 3's oral, so that the split reflects what you found hard.

The previous hour is the end of Unit 3, [Hour 70: Review of Part 14, Relativity and the retelling](../../unit-3-electromagnetism/hours/hour-70-review-of-part-14.md), and the next is [Hour 5: Review of Part 1, Counting microstates](hour-05-review-of-part-1.md).

## The question

How does counting microstates give temperature?

## The history

Boltzmann's counting argument of 1877 gave $S = k \log W$.

## The reading for these hours

In order, the four hours cover the following.

1. Skim Reif chapter 1, since you already know random walks.
2. Read Reif chapter 2, "Statistical description of systems of particles," over two hours.
3. Read the start of Reif chapter 3, "Statistical thermodynamics."

**Key problem (the density of states).** For $N$ free particles of mass $m$ in a box of volume $V$, the phase-space volume with total energy at most $E$ is $\Phi(E) = V^N \cdot \operatorname{vol}(B_{3N}(\sqrt{2mE}))$, where $B_{3N}(r)$ is the ball of radius $r$ in $\mathbb{R}^{3N}$.

1. Show that $\Phi(E) \propto V^N E^{3N/2}$, and that the number of states between $E$ and $E + \delta E$ is $\Omega(E) \approx \Phi'(E) \, \delta E$.
2. Show that a fraction $1 - (1 - \varepsilon)^{3N}$ of the ball's volume lies within relative distance $\varepsilon$ of its surface, and evaluate this for $\varepsilon = 10^{-10}$ and $N = 10^{23}$.
3. Conclude that $\ln \Omega(E) = (3N/2) \ln E + O(N)$ and that, to leading order in $N$, $\ln \Omega(E)$ and $\ln \Phi(E)$ agree. This is why it doesn't matter whether you count states in a thin shell or in the whole ball.

## Where your work goes

Your notes for each hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in files named by the hour and topic, such as `hour-01-counting-microstates.md`, and your write-up of each hour's exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/`, in a file named by the hour, such as `hour-01.md`. None of these files appear on the site.
