# Unit 2, Hour 16: Parametric resonance

This is Hour 16 of Unit 2, Classical mechanics, and the first of the four reading hours of Part 4, Hamilton's equations, which takes Hours 16 to 19 and closes with a review in Hour 20. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 15: Review of Part 3, Oscillations, with and without friction](hour-15-review-of-part-3.md), and the next is [Hour 17: Hamilton's equations](hour-17-hamiltons-equations.md).

## The question

What changes if position and momentum are treated as equals?

## The history

Hamilton reformulated mechanics in 1834 and 1835 by carrying over his theory of optics, in which light rays and wavefronts had the same relationship as paths and action. Faraday saw parametric resonance in vibrating liquids in 1831, and Rayleigh explained it in 1883.

## The reading

Read L&L §27 (Parametric resonance), and skim §28 (Anharmonic oscillations) and §29 (Resonance in non-linear oscillations).

**Problem (parametric amplification).** Following L&L §27, take $\ddot x + \omega_0^2 \left(1 + h \cos((2\omega_0 + \varepsilon)t)\right) x = 0$ with $h \ll 1$.

1. Show that solutions grow exponentially when $-h\omega_0/2 < \varepsilon < h\omega_0/2$, with growth rate $s$ given by $s^2 = \tfrac14\left[(h\omega_0/2)^2 - \varepsilon^2\right]$, so $s = h\omega_0/4$ at exact resonance.
2. An LC tank's capacitance is pumped by a varactor so that $1/C(t) = (1/C_0)(1 + h\cos(2\omega_0 t))$. Show that the charge obeys L&L's equation, so a signal at $\omega_0$ grows at rate $h\omega_0/4$. Find the $h$ needed for a gain of 20 dB in 100 cycles.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-16-parametric-resonance.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-16.md`. Neither file appears on the site.
