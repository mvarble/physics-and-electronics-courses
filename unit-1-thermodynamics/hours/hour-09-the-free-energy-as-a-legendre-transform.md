# Unit 1, Hour 9: The free energy as a Legendre transform

This is Hour 9 of Unit 1, Thermodynamics, and the second of the four reading hours of Part 2, Entropy, the potentials and the battery, which takes Hours 8 to 11 and closes with a review in Hour 12. The unit is read in Fermi's *Thermodynamics* (Dover), which is cited by chapter and section title because the Dover contents list is unnumbered.

The previous hour is [Hour 8: Entropy and the free expansion](hour-08-entropy-and-the-free-expansion.md), and the next is [Hour 10: The reversible electric cell](hour-10-the-reversible-electric-cell.md).

## The question

Which energy function is the right one when temperature, not entropy, is held fixed, and where does a battery's voltage come from?

## The reading

Read the sections of Fermi's chapter V on the free energy and on the thermodynamic potential at constant pressure.

**Problem 1 (the potentials as Legendre transforms).** Assume $U(S, V)$ is twice differentiable and strictly convex, with $T = \partial U/\partial S$ and $p = -\partial U/\partial V$.

1. Show that $F(T, V) = \inf_S [U(S, V) - TS]$, so that $-F(\cdot, V)$ is the convex conjugate of $U(\cdot, V)$ in the variable $S$. Conclude that $F$ is concave in $T$ and that $\partial F/\partial T = -S$.
2. Show that the heat capacity $C_V = T(\partial S/\partial T)_V$ is positive exactly when $\partial^2 U/\partial S^2 > 0$, so stability of the system is convexity of $U$.
3. Write $G(T, p)$ the same way, as a transform of $U$ in both $S$ and $V$, and derive the four Maxwell relations from the equality of mixed partial derivatives of $U$, $F$, $H$ and $G$.

**Problem 2 (the maximum work).** A system exchanges heat with a single reservoir at temperature $T$ and goes from a state $A$ to a state $B$, both at temperature $T$. Using the Clausius inequality, show that the work it does satisfies $L \le F(A) - F(B)$, with equality when the change is reversible. This is Fermi's chapter V section on the free energy.

Keep this page, because Unit 2's mechanics and its bridge to large deviations reuse it.

## Where your work goes

Your notes for this hour go in [`work/unit-1-thermodynamics/notes/`](../../work/unit-1-thermodynamics/notes/), in a file named by the hour and topic, such as `hour-09-the-free-energy-as-a-legendre-transform.md`, and your write-up of its exercises goes in `work/unit-1-thermodynamics/answers/hour-09.md`. Neither file appears on the site.
