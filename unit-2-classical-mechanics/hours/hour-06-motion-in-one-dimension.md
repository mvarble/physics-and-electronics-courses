# Unit 2, Hour 6: Motion in one dimension

This is Hour 6 of Unit 2, Classical mechanics, and the first of the four reading hours of Part 2, Orbits and scattering, which takes Hours 6 to 9 and closes with a review in Hour 10. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 5: Review of Part 1, Least action and conservation laws](hour-05-review-of-part-1.md), and the next is [Hour 7: Reduced mass and central fields](hour-07-reduced-mass-and-central-fields.md).

## The question

How did planetary orbits and alpha particles each reveal the structure of the world?

## The history

Kepler found his laws from Tycho's data in 1609 and 1619, and Newton derived them in the *Principia* in 1687. In Manchester, Geiger and Marsden's alpha particles bounced back off gold foil, and Rutherford explained it with a nucleus in 1911. That model's instability is where the quantum story begins.

## The reading

Read L&L chapter III, §11 (Motion in one dimension), and skim §12 (Determination of the potential energy from the period of oscillation).

**Problem 1 (the pendulum at large amplitude).** A pendulum of length $l$ swings with amplitude $\varphi_0$. Use §11's formula for the period to show that $T = 4\sqrt{l/g}\, K(\sin(\varphi_0/2))$, where $K(k) = \int_0^{\pi/2} \mathrm{d}\theta / \sqrt{1 - k^2 \sin^2\theta}$ is the complete elliptic integral of the first kind. Expand to show $T \approx 2\pi\sqrt{l/g}\,(1 + \varphi_0^2/16)$, and find the amplitude at which the period is 1% longer than the small-swing period.

**Problem 2 (the only isochronous potential).** §12 turns the question around and recovers the potential from the period $T(E)$, by solving an Abel integral equation. For a potential symmetric about its minimum, show that if $T(E)$ is constant then $U$ is quadratic in $x$. Then note that a bob sliding on a cycloid has a potential energy that is quadratic in arc length, which is why Huygens's 1673 cycloidal pendulum keeps time at any amplitude.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-06-motion-in-one-dimension.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-06.md`. Neither file appears on the site.
