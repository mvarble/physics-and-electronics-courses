# Unit 2, Hour 26: The LC capstone

This is Hour 26 of Unit 2, Classical mechanics, and the first of the four reading hours of Part 6, The capstone and the Legendre bridge, which takes Hours 26 to 29 and closes with a review in Hour 30. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 25: Review of Part 5, Phase space, Hamilton–Jacobi and adiabatic invariants](hour-25-review-of-part-5.md), and the next is [Hour 27: The Legendre bridge, part one](hour-27-the-legendre-bridge-part-one.md).

## The question

Why is momentum a slope, and why does the same structure run through thermodynamics, mechanics and the large deviations of noise?

## The history

Cramér's large-deviation theorem (1938) and Freidlin and Wentzell's action for small-noise diffusions (1970s) brought Legendre transforms into probability. Pontryagin's maximum principle (1950s) brought into optimal control a costate that behaves exactly like momentum.

## The reading

**Problem (the LC tank in full).** Take $L = 10\,\mu\mathrm{H}$ and $C = 100\,\mathrm{pF}$.

1. Write the tank's Lagrangian and Hamiltonian, its orbit in the $(q, \Phi)$ plane for energy $E$, and its action $I = E/\omega_0$. Find the resonant frequency $f_0$.
2. Add $R = 1\,\Omega$ in series. Compute $Q = (1/R)\sqrt{L/C}$, the bandwidth $\Delta f = f_0/Q$, and the time for the stored energy to fall by a factor of $e$.
3. At resonance, compute the impedance of the series circuit ($R$, $L$ and $C$ in series) and of the parallel circuit ($C$ in parallel with the series combination of $L$ and $R$). Show that the second is approximately $Q^2 R$, and evaluate both.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-26-the-lc-capstone.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-26.md`. Neither file appears on the site.
