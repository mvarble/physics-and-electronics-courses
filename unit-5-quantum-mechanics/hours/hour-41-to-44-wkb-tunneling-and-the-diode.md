# Unit 5, Hours 41–44: WKB, tunneling and the diode

These are Hours 41 to 44 of Unit 5, Quantum mechanics, the four reading hours of Part 9, WKB, tunneling and the diode. The review hour that closes the part is [Hour 45: Review of Part 9, WKB, tunneling and the diode](hour-45-review-of-part-9.md). Baggott, *The Quantum Story* (2011), leads the unit: each part opens with his chapter on the experiment, the puzzle and who was stuck on what, and then Griffiths, *Introduction to Quantum Mechanics*, 2nd edition (2005), gives the derivation that answers it. Griffiths is cited by section number, checked against the 2nd edition's contents list, and Baggott's chapter numbers and titles were checked against a library catalogue record.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 4's oral, so that the split reflects what you found hard.

The previous hour is [Hour 40: Review of Part 8, Solids and bands](hour-40-review-of-part-8.md), and the next is [Hour 45: Review of Part 9, WKB, tunneling and the diode](hour-45-review-of-part-9.md).

## The question

How does a diode rectify, and where do tunneling and $kT/q$ show up in a real device?

## The history

Gamow explained alpha decay and Fowler and Nordheim explained field emission, both in 1928. Shockley gave the theory of the junction diode in 1949, and Esaki built the tunnel diode in 1957.

## The reading for these hours

In order, the four hours cover the following.

1. Read Griffiths 8.1 and 8.2, on WKB in the classical region and tunneling.
2. Spend two hours on the diode capstone.
3. Spend the last hour on the unit's written retelling.

**Key problem 1 (the trap time).** An electron of energy $E$ tunnels through a rectangular barrier of height $V_0 > E$ and width $x$. Using WKB, or the exact result in the limit $\kappa x \gg 1$, show that the transmission is approximately $e^{-2\kappa x}$ with $\kappa = \sqrt{2m(V_0 - E)}/\hbar$. Conclude that a trap at depth $x$ in an oxide exchanges electrons with the channel at a rate proportional to $e^{-2\kappa x}$, so its relaxation time is $\tau = \tau_0 e^{2\kappa x}$. This is the input that McWhorter's model in Unit 4 took as given. Estimate how much $\tau$ changes per nanometre of depth for a 3 eV barrier.

**Key problem 2 (the diode).** Using the Fermi–Dirac statistics of Griffiths 5.4 and Reif chapter 9, treat a p–n junction with acceptor density $N_A$ and donor density $N_D$, both fully ionized, in a semiconductor with intrinsic carrier density $n_i$.

1. Require that the Fermi level be constant across the junction in equilibrium, and show that the built-in voltage is $V_{\mathrm{bi}} = (kT/q)\ln(N_A N_D/n_i^2)$.
2. Assume that carriers crossing the junction obey the Boltzmann tail of the Fermi–Dirac distribution and that the applied voltage $V$ lowers the barrier by $qV$. Show that the current is $I = I_s(e^{qV/kT} - 1)$, the curve whose shot noise Unit 4 computed.

## Where your work goes

Your notes for each hour go in [`work/unit-5-quantum-mechanics/notes/`](../../work/unit-5-quantum-mechanics/notes/), in files named by the hour and topic, such as `hour-41-wkb-tunneling-and-the-diode.md`, and your write-up of each hour's exercises goes in `work/unit-5-quantum-mechanics/answers/`, in a file named by the hour, such as `hour-41.md`. None of these files appear on the site. The unit's written retelling goes in `work/unit-5-quantum-mechanics/retelling.md`.
