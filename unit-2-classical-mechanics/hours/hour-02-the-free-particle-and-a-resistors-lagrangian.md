# Unit 2, Hour 2: The free particle and a resistor's Lagrangian

This is Hour 2 of Unit 2, Classical mechanics, and the second of the four reading hours of Part 1, Least action and conservation laws, which takes Hours 1 to 4 and closes with a review in Hour 5. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 1: Generalised coordinates and least action](hour-01-generalised-coordinates-and-least-action.md), and the next is [Hour 3: Noether's theorem: energy and momentum](hour-03-noethers-theorem-energy-and-momentum.md).

## The question

Why does nature pick the path it does, and where do conservation laws come from?

## The reading

Read L&L §3 (Galileo's relativity principle), §4 (The Lagrangian for a free particle) and §5 (The Lagrangian for a system of particles).

**Problem 1 (the free particle).** Write out L&L's argument in §4 in full: homogeneity of space and time and isotropy of space make $\mathcal{L}$ a function of $v^2$ alone, and invariance of the equations of motion under a Galilean boost makes $\mathcal{L} = \tfrac12 m v^2$ up to a total time derivative. Show explicitly that $\mathcal{L}$ and $\mathcal{L} + \mathrm{d}f(q, t)/\mathrm{d}t$ give the same Euler–Lagrange equations.

**Problem 2 (what a resistor does to the Lagrangian).** Add a resistor $R$ to [Hour 1](hour-01-generalised-coordinates-and-least-action.md)'s loop, so that the circuit equation becomes $L \ddot q + R \dot q + q/C = 0$.

1. For any Lagrangian $\mathcal{L}(q, \dot q)$ with no explicit time dependence, show that the energy function $E = \dot q \, \partial \mathcal{L}/\partial \dot q - \mathcal{L}$ is constant along solutions.
2. Show that the circuit's energy $\tfrac12 L \dot q^2 + q^2/(2C)$ decreases at the rate $R \dot q^2$ along solutions of the RLC equation.
3. Check that the time-dependent Lagrangian $\mathcal{L} = e^{Rt/L}\left(\tfrac12 L \dot q^2 - q^2/(2C)\right)$ has the RLC equation as its Euler–Lagrange equation. So the resistor doesn't make a Lagrangian impossible; it makes the natural one depend explicitly on time, which is what destroys conservation of energy. L&L handle friction differently, with the dissipative function of §25, which comes in [Hour 13](hour-13-damped-oscillations-and-q.md).

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-02-the-free-particle-and-a-resistors-lagrangian.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-02.md`. Neither file appears on the site.
