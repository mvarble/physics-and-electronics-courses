# Unit 2, Hour 13: Damped oscillations and $Q$

This is Hour 13 of Unit 2, Classical mechanics, and the third of the four reading hours of Part 3, Oscillations, with and without friction, which takes Hours 11 to 14 and closes with a review in Hour 15. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 12: Coupled oscillations](hour-12-coupled-oscillations.md), and the next is [Hour 14: Forced oscillations with friction](hour-14-forced-oscillations-with-friction.md).

## The question

Why does almost everything near equilibrium oscillate, and what decides how sharp a resonance is?

## The reading

Read L&L §25 (Damped oscillations).

**Problem (the ring-down).** Use L&L's dissipative function $F = \tfrac12 R \dot q^2$ to write the series RLC circuit's equation, $L \ddot q + R \dot q + q/C = 0$.

1. Show that in the underdamped case $q(t) = A e^{-\lambda t} \cos(\omega t + \varphi)$, with $\lambda = R/(2L)$ and $\omega = \sqrt{\omega_0^2 - \lambda^2}$.
2. Define $Q = \omega_0 L/R$. Show that for $Q \gg 1$ the stored energy decays as $e^{-\omega_0 t/Q}$, and that $Q$ is $2\pi$ times the energy stored divided by the energy lost per cycle.
3. Plot $q(t)$ for $Q = 10$ and for $Q = 0.5$, and count the visible cycles in the first case.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-13-damped-oscillations-and-q.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-13.md`. Neither file appears on the site.
