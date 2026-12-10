# Unit 2, Hour 1: Generalised coordinates and least action

This is Hour 1 of Unit 2, Classical mechanics, and the first of the four reading hours of Part 1, Least action and conservation laws, which takes Hours 1 to 4 and closes with a review in Hour 5. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is the end of Unit 1, [Hour 12: Review of Part 2, Entropy, the potentials and the battery](../../unit-1-thermodynamics/hours/hour-12-review-of-part-2.md), and the next is [Hour 2: The free particle and a resistor's Lagrangian](hour-02-the-free-particle-and-a-resistors-lagrangian.md).

## The question

Why does nature pick the path it does, and where do conservation laws come from?

## The history

Maupertuis proposed a principle of least action in 1744. Euler and Lagrange made it a calculus, and Lagrange's *Analytical Mechanics* (1788) famously has no diagrams. Noether's theorem, which ties symmetries to conservation laws, came in 1918.

## The reading

Read L&L chapter I, §1 (Generalised co-ordinates) and §2 (The principle of least action).

**Problem 1 (the Euler–Lagrange equation).** Let $\mathcal{L}(q, \dot q, t)$ be twice continuously differentiable and $S[q] = \int_{t_1}^{t_2} \mathcal{L}(q, \dot q, t) \, \mathrm{d}t$. Show that if $q$ is a $C^2$ path that makes $S$ stationary among all $C^2$ paths with the same endpoints, then $\frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{\partial \mathcal{L}}{\partial \dot q}\right) = \frac{\partial \mathcal{L}}{\partial q}$ on $[t_1, t_2]$. The step that needs care is the fundamental lemma of the calculus of variations: if $\int f \eta \, \mathrm{d}t = 0$ for every smooth $\eta$ vanishing at the endpoints and $f$ is continuous, then $f = 0$. Prove it.

**Problem 2 (the LC circuit).** For a capacitor $C$ and inductor $L$ in a loop, with $q$ the charge on the capacitor, take $\mathcal{L} = \tfrac12 L \dot q^2 - q^2/(2C)$. (The script $\mathcal{L}$ is the Lagrangian; the italic $L$ is the inductance.) Show that its Euler–Lagrange equation is Kirchhoff's $L \ddot q + q/C = 0$, and identify which term is the inductor's magnetic energy and which is the capacitor's electric energy.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-01-generalised-coordinates-and-least-action.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-01.md`. Neither file appears on the site.
