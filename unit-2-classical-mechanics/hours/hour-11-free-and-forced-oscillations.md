# Unit 2, Hour 11: Free and forced oscillations

This is Hour 11 of Unit 2, Classical mechanics, and the first of the four reading hours of Part 3, Oscillations, with and without friction, which takes Hours 11 to 14 and closes with a review in Hour 15. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 10: Review of Part 2, Orbits and scattering](hour-10-review-of-part-2.md), and the next is [Hour 12: Coupled oscillations](hour-12-coupled-oscillations.md).

## The question

Why does almost everything near equilibrium oscillate, and what decides how sharp a resonance is?

## The history

Huygens built the pendulum clock in 1656 and noticed that two clocks hanging on one beam synchronized. Rayleigh's *Theory of Sound* (1877) introduced the dissipation function and set out resonance in the form that engineers still use.

## The reading

Read L&L chapter V, §21 (Free oscillations in one dimension) and §22 (Forced oscillations).

**Problem (the Green's function of an LC circuit).** An LC loop is driven by a voltage source $v(t)$, so $L \ddot q + q/C = v(t)$, with $\omega_0 = 1/\sqrt{LC}$.

1. Show that the causal solution of $L \ddot G + G/C = \delta(t)$ with $G = 0$ for $t < 0$ is $G(t) = \theta(t) \sin(\omega_0 t)/(L\omega_0)$, and that $q(t) = \int G(t - s) \, v(s) \, \mathrm{d}s$ solves the driven equation for a circuit at rest in the far past.
2. For a step $v(t) = V_0 \, \theta(t)$, compute $q(t)$ and the current $I(t)$, and check that the capacitor voltage oscillates between $0$ and $2V_0$.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-11-free-and-forced-oscillations.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-11.md`. Neither file appears on the site.
