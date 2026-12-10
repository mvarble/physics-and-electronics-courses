# Unit 2, Hour 3: Noether's theorem: energy and momentum

This is Hour 3 of Unit 2, Classical mechanics, and the third of the four reading hours of Part 1, Least action and conservation laws, which takes Hours 1 to 4 and closes with a review in Hour 5. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 2: The free particle and a resistor's Lagrangian](hour-02-the-free-particle-and-a-resistors-lagrangian.md), and the next is [Hour 4: Angular momentum and mechanical similarity](hour-04-angular-momentum-and-mechanical-similarity.md).

## The question

Why does nature pick the path it does, and where do conservation laws come from?

## The reading

Read L&L chapter II, §6 (Energy), §7 (Momentum) and §8 (Centre of mass).

**Problem 1 (Noether's theorem).** Let $\mathcal{L}(q, \dot q)$ be a Lagrangian on $\mathbb{R}^n$, and let $q \mapsto q + \varepsilon K(q)$ be a one-parameter family of transformations with $\mathcal{L}(q + \varepsilon K, \dot q + \varepsilon \, DK(q) \, \dot q) = \mathcal{L}(q, \dot q) + O(\varepsilon^2)$. Show that $\sum_i (\partial \mathcal{L}/\partial \dot q_i) \, K_i(q)$ is constant along solutions. Apply it to translations, $K =$ a constant vector, to get L&L's conservation of momentum in §7.

**Problem 2 (time translation).** Show that if $\mathcal{L}$ has no explicit time dependence, the energy $E = \sum_i \dot q_i \, \partial \mathcal{L}/\partial \dot q_i - \mathcal{L}$ is conserved, as in L&L §6. Compute $E$ for the LC Lagrangian and show that it is $\tfrac12 L I^2 + q^2/(2C)$, with $I = \dot q$.

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-03-noethers-theorem-energy-and-momentum.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-03.md`. Neither file appears on the site.
