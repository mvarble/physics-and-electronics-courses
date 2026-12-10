# Unit 3, Hours 41–44: The lumped-circuit limit

These are Hours 41 to 44 of Unit 3, Electromagnetism, the four reading hours of Part 9, The lumped-circuit limit. The review hour that closes the part is [Hour 45: Review of Part 9, The lumped-circuit limit](hour-45-review-of-part-9.md). The unit is read in Griffiths, *Introduction to Electrodynamics*, 3rd edition (1999), cited below by its section numbers. Those numbers were checked against a 3rd-edition contents list, which stops at sections, so subsections are named by topic. No problem numbers are cited, because no 3rd-edition problem list was found. The pace is about one section an hour, which is brisk for Griffiths, so expect some hours to run long.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 2's oral, so that the split reflects what you found hard.

The previous hour is [Hour 40: Review of Part 8, Maxwell's equations and energy flow](hour-40-review-of-part-8.md), and the next is [Hour 45: Review of Part 9, The lumped-circuit limit](hour-45-review-of-part-9.md).

## The question

When is Kirchhoff's circuit theory exact, and what breaks when it isn't?

## The history

Kirchhoff's circuit laws date from 1845, and Steinmetz brought complex numbers to AC circuits in 1893.

## The reading for these hours

In order, the four hours cover the following.

1. This part has no new Griffiths reading. All four hours are the lumped-circuit capstone.

The key problems come in this order.

**Key problem 1 (when Kirchhoff's laws hold).**

1. Integrate Faraday's law around a closed path through a circuit's wires and terminals. Show that the sum of the voltages across the elements on the path is $-\mathrm{d}\Phi_B/\mathrm{d}t$, where $\Phi_B$ is the flux through the path. Conclude that Kirchhoff's voltage law is exact when no changing flux threads any loop except inside the elements you call inductors.
2. Integrate the continuity equation $\nabla \cdot \mathbf{J} = -\partial\rho/\partial t$ over a small region around a node. Conclude that Kirchhoff's current law is exact when no charge builds up anywhere except on the elements you call capacitors.
3. A signal takes time $\ell/c$ to cross a circuit of size $\ell$. Show that the retardation shifts the phase by $2\pi\ell/\lambda$ at frequency $f = c/\lambda$, and estimate the largest circuit for which that shift is under 0.1 rad at 10 MHz and at 1.5 GHz.

**Key problem 2 ($R$, $L$ and $C$ from the fields).** Define $R = V/I$, $L = \Phi/I$ and $C = Q/V$ from the fields, and show that they agree with the energy definitions $P = I^2 R$, $W = \tfrac12 LI^2$ and $W = \tfrac12 CV^2$ for a resistor, a solenoid and a parallel-plate capacitor.

**Key problem 3 (impedance).** With voltages and currents written as $\operatorname{Re}(V e^{j\omega t})$, show that the impedances of $R$, $L$ and $C$ are $R$, $j\omega L$ and $1/(j\omega C)$. For the series RLC circuit, show that $|Z|$ is smallest at $\omega_0 = 1/\sqrt{LC}$, and that the current's half-power bandwidth is $\omega_0/Q$. Check this against the $\chi(\omega)$ from Unit 2, [Hour 14](../../unit-2-classical-mechanics/hours/hour-14-forced-oscillations-with-friction.md).

## Where your work goes

Your notes for each hour go in [`work/unit-3-electromagnetism/notes/`](../../work/unit-3-electromagnetism/notes/), in files named by the hour and topic, such as `hour-41-the-lumped-circuit-limit.md`, and your write-up of each hour's exercises goes in `work/unit-3-electromagnetism/answers/`, in a file named by the hour, such as `hour-41.md`. None of these files appear on the site.
