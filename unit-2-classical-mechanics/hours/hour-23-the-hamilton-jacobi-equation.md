# Unit 2, Hour 23: The Hamilton–Jacobi equation

This is Hour 23 of Unit 2, Classical mechanics, and the third of the four reading hours of Part 5, Phase space, Hamilton–Jacobi and adiabatic invariants, which takes Hours 21 to 24 and closes with a review in Hour 25. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 22: Liouville's theorem](hour-22-liouvilles-theorem.md), and the next is [Hour 24: Adiabatic invariants](hour-24-adiabatic-invariants.md).

## The question

What is conserved about a whole cloud of possible states, and what survives when a system is changed slowly?

## The reading

Read L&L §47 (The Hamilton–Jacobi equation), and skim §48 (Separation of the variables).

**Problem (Hamilton–Jacobi for the oscillator).** For $H = p^2/(2m) + \tfrac12 m\omega^2 q^2$, look for a solution of $\partial S/\partial t + H(q, \partial S/\partial q) = 0$ of the form $S = W(q) - Et$.

1. Find $W(q)$ as an integral, and use L&L's rule $\partial S/\partial E = \text{constant}$ to recover $q(t) = \sqrt{2E/(m\omega^2)} \sin(\omega(t - t_0))$.
2. Check that $\oint (\partial W/\partial q) \, \mathrm{d}q$ over one period is $2\pi E/\omega$, which is $2\pi$ times the action from [Hour 21](hour-21-canonical-transformations.md).

**Open question.** Surfaces of constant $S$ move through configuration space, and particles move perpendicular to them, much as rays move perpendicular to the wavefronts of a light wave. Hamilton saw this analogy in the 1830s. What wave equation would have $S/\hbar$ as the phase of its solutions in the limit of short wavelength? Schrödinger answered this in 1926, and Unit 5 reads his answer.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-23-the-hamilton-jacobi-equation.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-23.md`. Neither file appears on the site.
