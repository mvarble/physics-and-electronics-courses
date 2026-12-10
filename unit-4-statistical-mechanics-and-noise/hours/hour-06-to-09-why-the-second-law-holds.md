# Unit 4, Hours 6–9: Why the second law holds

These are Hours 6 to 9 of Unit 4, Statistical mechanics and noise, the four reading hours of Part 2, Why the second law holds. The review hour that closes the part is [Hour 10: Review of Part 2, Why the second law holds](hour-10-review-of-part-2.md). The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 3's oral, so that the split reflects what you found hard.

The previous hour is [Hour 5: Review of Part 1, Counting microstates](hour-05-review-of-part-1.md), and the next is [Hour 10: Review of Part 2, Why the second law holds](hour-10-review-of-part-2.md).

## The question

Why does the second law hold, when every collision is reversible?

## The history

Loschmidt raised his reversibility objection in 1876, and Boltzmann answered it statistically.

## The reading for these hours

In order, the four hours cover the following.

1. Read the rest of Reif chapter 3, on thermal interaction, temperature and entropy.
2. Skim Reif chapter 4, "Macroscopic parameters."
3. Skim Reif chapter 5, "Simple applications of macroscopic thermodynamics," which is Fermi again.

**Key problem (why temperatures equalize).** Two systems with state counts $\Omega_1(E_1)$ and $\Omega_2(E_2)$ share a fixed total energy $E$, and every joint microstate is equally likely.

1. Show that the most probable $E_1$ satisfies $\beta_1(E_1) = \beta_2(E - E_1)$, with $\beta = \partial \ln \Omega / \partial E$.
2. Take $\Omega_i(E_i) \propto E_i^{f_i}$ with $f_1$ and $f_2$ of order $N$. Use Laplace's method to show that the distribution of $E_1$ is approximately Gaussian about its peak, with relative width of order $N^{-1/2}$.
3. Identify $\beta$ with $1/kT$ by comparing $\partial \ln \Omega / \partial E$ with Fermi's $\mathrm{d}S = \delta Q / T$, using $S = k \ln \Omega$.

## Where your work goes

Your notes for each hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in files named by the hour and topic, such as `hour-06-why-the-second-law-holds.md`, and your write-up of each hour's exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/`, in a file named by the hour, such as `hour-06.md`. None of these files appear on the site.
