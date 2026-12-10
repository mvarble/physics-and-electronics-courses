# Unit 4, Hours 11–14: The canonical distribution

These are Hours 11 to 14 of Unit 4, Statistical mechanics and noise, the four reading hours of Part 3, The canonical distribution. The review hour that closes the part is [Hour 15: Review of Part 3, The canonical distribution](hour-15-review-of-part-3.md). The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 3's oral, so that the split reflects what you found hard.

The previous hour is [Hour 10: Review of Part 2, Why the second law holds](hour-10-review-of-part-2.md), and the next is [Hour 15: Review of Part 3, The canonical distribution](hour-15-review-of-part-3.md).

## The question

What is the probability of a state when the system sits in a heat bath?

## The history

Gibbs's *Elementary Principles in Statistical Mechanics* (1902) introduced the ensembles.

## The reading for these hours

In order, the four hours cover the following.

1. Read Reif chapter 6, "Basic methods and results of statistical mechanics," which covers ensembles, the canonical distribution, mean values and the grand canonical distribution.

**Key problem 1 (the canonical distribution by maximum entropy).** On a finite or countable set of states with energies $E_r$, maximize the entropy $-\sum p_r \ln p_r$ subject to $\sum p_r = 1$ and $\sum p_r E_r = U$. Show that the maximizer is $p_r = e^{-\beta E_r}/Z(\beta)$, with $\beta$ chosen so that the mean energy is $U$, and that it is the unique maximizer.

**Key problem 2 (energy fluctuations).** Show that $\lambda \mapsto \ln Z(\beta - \lambda) - \ln Z(\beta)$ is the cumulant generating function of the energy under the canonical distribution, so $\langle E \rangle = -\partial \ln Z / \partial \beta$ and $\operatorname{Var}(E) = \partial^2 \ln Z / \partial \beta^2$. Conclude that $\operatorname{Var}(E) = kT^2 C_V$, and that relative fluctuations in $E$ are of order $N^{-1/2}$ when $C_V$ and $\langle E \rangle$ are both proportional to $N$.

## Where your work goes

Your notes for each hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in files named by the hour and topic, such as `hour-11-the-canonical-distribution.md`, and your write-up of each hour's exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/`, in a file named by the hour, such as `hour-11.md`. None of these files appear on the site.
