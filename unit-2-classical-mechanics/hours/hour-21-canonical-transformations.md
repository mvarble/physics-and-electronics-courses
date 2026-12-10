# Unit 2, Hour 21: Canonical transformations

This is Hour 21 of Unit 2, Classical mechanics, and the first of the four reading hours of Part 5, Phase space, Hamilton–Jacobi and adiabatic invariants, which takes Hours 21 to 24 and closes with a review in Hour 25. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 20: Review of Part 4, Hamilton's equations](hour-20-review-of-part-4.md), and the next is [Hour 22: Liouville's theorem](hour-22-liouvilles-theorem.md).

## The question

What is conserved about a whole cloud of possible states, and what survives when a system is changed slowly?

## The history

Liouville's theorem (1838) and Jacobi's equation came out of Hamilton's work in the 1830s. Ehrenfest's adiabatic principle in the 1910s explained why Bohr and Sommerfeld quantized the action $\oint p \, \mathrm{d}q$, which is the bridge from this part to the old quantum theory.

## The reading

Read L&L §45 (Canonical transformations).

**Problem (action and angle for the oscillator).** Take $H = p^2/(2m) + \tfrac12 m\omega^2 q^2$, and define new variables $(\theta, I)$ by $q = \sqrt{2I/(m\omega)} \sin\theta$ and $p = \sqrt{2Im\omega} \cos\theta$.

1. Show that the map $(\theta, I) \mapsto (q, p)$ has Jacobian determinant $1$, or equivalently that $\mathrm{d}q \wedge \mathrm{d}p = \mathrm{d}\theta \wedge \mathrm{d}I$, so it is canonical.
2. Show that $H = \omega I$, that $I$ is the phase-space area of the orbit divided by $2\pi$, and that Hamilton's equations become $\dot\theta = \omega$ and $\dot I = 0$.
3. For the LC circuit, with $m$ replaced by $L$, $p$ by the flux $\Phi$ and $\omega$ by $1/\sqrt{LC}$, write the energy as $\omega I$ and express $I$ in terms of the charge amplitude $q_0$.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-21-canonical-transformations.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-21.md`. Neither file appears on the site.
