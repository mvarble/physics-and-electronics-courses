# Unit 4, Hour 33: Brownian motion and Einstein's relation

This is Hour 33 of Unit 4, Statistical mechanics and noise, and the third of the four reading hours of Part 7, The resistor as a black body, which takes Hours 31 to 34 and closes with a review in Hour 35. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 32: The quantum correction and the noise floor](hour-32-the-quantum-correction-and-the-noise-floor.md), and the next is [Hour 34: Dissipation and the fluctuating force](hour-34-dissipation-and-the-fluctuating-force.md).

## The question

How much noise does a resistor make, and why is it exactly $4kTR$?

## The reading

Read the sections of Reif chapter 15 on Brownian motion: the Langevin equation and the mean-square displacement.

**Problem (Einstein's relation).** A particle of mass $m$ in a fluid obeys $m \, \mathrm{d}v = -\gamma v \, \mathrm{d}t + \sqrt{2\Gamma} \, \mathrm{d}W$, where $\Gamma$ is the unknown strength of the random force.

1. Solve for the stationary variance of $v$, and for the long-time mean square displacement $\langle x(t)^2 \rangle \approx 2Dt$. Show that $D = \Gamma/\gamma^2$.
2. Without further input, $\Gamma$ is a free parameter, so $D$ is not determined by $\gamma$. Show that equipartition, $\langle \tfrac12 m v^2 \rangle = \tfrac12 kT$, forces $\Gamma = \gamma kT$, and conclude $D = kT/\gamma$. This is the one place in the argument where physics enters; everything else is a statement about the Ornstein–Uhlenbeck process.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-33-brownian-motion-and-einsteins-relation.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-33.md`. Neither file appears on the site.
