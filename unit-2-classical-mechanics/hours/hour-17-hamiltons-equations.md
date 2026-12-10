# Unit 2, Hour 17: Hamilton's equations

This is Hour 17 of Unit 2, Classical mechanics, and the second of the four reading hours of Part 4, Hamilton's equations, which takes Hours 16 to 19 and closes with a review in Hour 20. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 16: Parametric resonance](hour-16-parametric-resonance.md), and the next is [Hour 18: Poisson brackets](hour-18-poisson-brackets.md).

## The question

What changes if position and momentum are treated as equals?

## The reading

Read L&L chapter VII, §40 (Hamilton's equations), and skim §41 (The Routhian).

**Problem (the Legendre transform from $\mathcal{L}$ to $H$).** Let $\mathcal{L}(q, \dot q)$ be $C^2$ with $\partial^2 \mathcal{L}/\partial \dot q^2 > 0$ everywhere and superlinear in $\dot q$.

1. Show that $H(q, p) = \sup_{\dot q} \left[p \dot q - \mathcal{L}(q, \dot q)\right]$ is attained at the unique $\dot q$ with $p = \partial \mathcal{L}/\partial \dot q$, that $H$ is convex in $p$, and that transforming $H$ back in $p$ returns $\mathcal{L}$.
2. Derive Hamilton's equations $\dot q = \partial H/\partial p$ and $\dot p = -\partial H/\partial q$ from the Euler–Lagrange equation.
3. For the LC Lagrangian, show that $p = L\dot q = LI$ is the flux $\Phi$ through the inductor and that $H = \Phi^2/(2L) + q^2/(2C)$.
4. Compare with Fermi's $F(T) = \inf_S \left[U - TS\right]$ from Unit 1, [Hour 9](../../unit-1-thermodynamics/hours/hour-09-the-free-energy-as-a-legendre-transform.md). Write both as conjugates and explain why $H$ comes out convex in $p$ while $F$ comes out concave in $T$.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-17-hamiltons-equations.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-17.md`. Neither file appears on the site.
