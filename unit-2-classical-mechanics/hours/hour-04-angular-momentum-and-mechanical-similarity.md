# Unit 2, Hour 4: Angular momentum and mechanical similarity

This is Hour 4 of Unit 2, Classical mechanics, and the fourth of the four reading hours of Part 1, Least action and conservation laws, which takes Hours 1 to 4 and closes with a review in Hour 5. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 3: Noether's theorem: energy and momentum](hour-03-noethers-theorem-energy-and-momentum.md), and the next is [Hour 5: Review of Part 1, Least action and conservation laws](hour-05-review-of-part-1.md).

## The question

Why does nature pick the path it does, and where do conservation laws come from?

## The reading

Read L&L §9 (Angular momentum) and §10 (Mechanical similarity).

**Problem (the virial theorem).** Following L&L §10, let a system of particles move in a bounded region of space with velocities that stay bounded, under a potential $U$ that is homogeneous of degree $k$ in the coordinates. Let $\langle \cdot \rangle$ denote the long-time average $\lim_{\tau \to \infty} \frac{1}{\tau} \int_0^\tau \cdot \, \mathrm{d}t$.

1. Show that $2\langle T \rangle = k \langle U \rangle$, where $T$ is the kinetic energy. The key step is that $\left\langle \frac{\mathrm{d}}{\mathrm{d}t} \sum \mathbf{p} \cdot \mathbf{r} \right\rangle = 0$ for a bounded function.
2. Deduce $\langle T \rangle = \langle U \rangle$ for the harmonic oscillator ($k = 2$) and $\langle T \rangle = -E$ for Newtonian gravity ($k = -1$), where $E$ is the total energy.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-04-angular-momentum-and-mechanical-similarity.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-04.md`. Neither file appears on the site.
