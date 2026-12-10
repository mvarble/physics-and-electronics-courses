# Unit 2, Hour 14: Forced oscillations with friction

This is Hour 14 of Unit 2, Classical mechanics, and the fourth of the four reading hours of Part 3, Oscillations, with and without friction, which takes Hours 11 to 14 and closes with a review in Hour 15. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 13: Damped oscillations and $Q$](hour-13-damped-oscillations-and-q.md), and the next is [Hour 15: Review of Part 3, Oscillations, with and without friction](hour-15-review-of-part-3.md).

## The question

Why does almost everything near equilibrium oscillate, and what decides how sharp a resonance is?

## The reading

Read L&L §26 (Forced oscillations under friction).

**Problem (the susceptibility and the absorbed power).** Drive the series RLC circuit with $v(t) = \operatorname{Re}(v_0 e^{-i\omega t})$, and write the steady-state charge as $q(t) = \operatorname{Re}(\chi(\omega) v_0 e^{-i\omega t})$. Let $\gamma = R/L$.

1. Show that $\chi(\omega) = 1/(L(\omega_0^2 - \omega^2 - i\gamma\omega))$, and that $\operatorname{Im}\chi(\omega) > 0$ for $\omega > 0$.
2. Show that the power delivered by the source, averaged over a cycle, is $P(\omega) = \tfrac12 \omega \operatorname{Im}\chi(\omega) \, |v_0|^2$, so only the imaginary part of $\chi$ absorbs energy.
3. Show that the full width of $P(\omega)$ at half its maximum is exactly $\gamma$, which equals $\omega_0/Q$.

Keep this page, because in Unit 4 $\operatorname{Im}\chi$ becomes the fluctuation–dissipation theorem.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-14-forced-oscillations-with-friction.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-14.md`. Neither file appears on the site.
