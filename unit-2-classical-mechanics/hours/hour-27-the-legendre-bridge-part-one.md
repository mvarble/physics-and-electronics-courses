# Unit 2, Hour 27: The Legendre bridge, part one

This is Hour 27 of Unit 2, Classical mechanics, and the second of the four reading hours of Part 6, The capstone and the Legendre bridge, which takes Hours 26 to 29 and closes with a review in Hour 30. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 26: The LC capstone](hour-26-the-lc-capstone.md), and the next is [Hour 28: The Legendre bridge, part two](hour-28-the-legendre-bridge-part-two.md).

## The question

Why is momentum a slope, and why does the same structure run through thermodynamics, mechanics and the large deviations of noise?

## The reading

**Problem (the Freidlin–Wentzell Hamiltonian).** For the diffusion $\mathrm{d}X = b(X) \, \mathrm{d}t + \sqrt{\varepsilon} \, \sigma \, \mathrm{d}W$ in one dimension, the Freidlin–Wentzell rate function has the Lagrangian $\mathcal{L}(x, \dot x) = (\dot x - b(x))^2/(2\sigma^2)$.

1. Show that its Legendre transform is $H(x, p) = b(x)p + \tfrac12 \sigma^2 p^2$.
2. Show that $H(x, p) = \lim_{h \to 0} \frac{1}{h} \log \mathbb{E}\left[\exp(p(X_h - x)) \mid X_0 = x\right]$ for $\varepsilon = 1$, so $H$ is the cumulant generating function of the increment per unit time. For a jump–diffusion with uncompensated jumps of Lévy measure $\nu$ added to the drift $b$, show that the same limit adds $\int (e^{pz} - 1) \, \nu(\mathrm{d}z)$.
3. For the Ornstein–Uhlenbeck process $b(x) = -\theta x$, solve the stationary Hamilton–Jacobi equation $H(x, V'(x)) = 0$ for the nonzero root, and show that $V(x) = \theta x^2/\sigma^2$. Check that $e^{-V(x)/\varepsilon}$ is exactly proportional to the stationary density of the process for every $\varepsilon > 0$.

In Unit 4 that density becomes the Boltzmann factor of an RC circuit.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-27-the-legendre-bridge-part-one.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-27.md`. Neither file appears on the site.
