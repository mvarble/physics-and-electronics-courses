# Unit 2, Hour 22: Liouville's theorem

This is Hour 22 of Unit 2, Classical mechanics, and the second of the four reading hours of Part 5, Phase space, Hamilton–Jacobi and adiabatic invariants, which takes Hours 21 to 24 and closes with a review in Hour 25. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 21: Canonical transformations](hour-21-canonical-transformations.md), and the next is [Hour 23: The Hamilton–Jacobi equation](hour-23-the-hamilton-jacobi-equation.md).

## The question

What is conserved about a whole cloud of possible states, and what survives when a system is changed slowly?

## The reading

Read L&L §46 (Liouville's theorem).

**Problem (Liouville's theorem).** Let $\varphi_t$ be the flow of Hamilton's equations on $\mathbb{R}^{2n}$.

1. Show that the vector field $(\partial H/\partial p, -\partial H/\partial q)$ has zero divergence, and conclude that $\varphi_t$ preserves Lebesgue measure.
2. Show that any density of the form $\rho = f(H)$ is stationary under the flow, and that a density $\rho(q, p, t)$ carried by the flow satisfies $\partial\rho/\partial t + \lbrace \rho, H \rbrace = 0$.

**Open question.** Lebesgue measure on phase space is invariant, but so is every density $f(H)$ and every measure on an energy shell. Statistical mechanics starts from the uniform measure on the energy shell. What would have to be true of the dynamics for that choice to be forced rather than assumed, and why is the answer stated in $(q, p)$ coordinates rather than $(q, \dot q)$? Unit 4 returns to this.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-22-liouvilles-theorem.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-22.md`. Neither file appears on the site.
