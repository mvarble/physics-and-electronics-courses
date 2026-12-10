# Unit 4, Hour 39: Only dissipation makes noise

This is Hour 39 of Unit 4, Statistical mechanics and noise, and the fourth of the four reading hours of Part 8, Fluctuation–dissipation, which takes Hours 36 to 39 and closes with a review in Hour 40. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 38: The RC circuit as an Ornstein–Uhlenbeck process](hour-38-the-rc-circuit-as-an-ornstein-uhlenbeck-process.md), and the next is [Hour 40: Review of Part 8, Fluctuation–dissipation](hour-40-review-of-part-8.md).

## The question

Why does only dissipation make noise, and what is an RC circuit as a random process?

## The reading

Skim the last section of Reif chapter 15, on fluctuations and the Onsager relations.

**Problem (only dissipation makes noise).** The general form of Nyquist's theorem says the open-circuit voltage noise of a passive network at temperature $T$ has one-sided density $S_V(f) = 4kT \operatorname{Re} Z(f)$.

1. For $R$ in parallel with $C$, compute $\operatorname{Re} Z(f)$, integrate $4kT \operatorname{Re} Z(f)$ over all $f$, and recover $kT/C$.
2. Show that a lossless $L$ or $C$ has $\operatorname{Re} Z = 0$, so it contributes no noise of its own, even though it shapes the noise of the resistors around it.
3. Write the series RLC circuit's response as the $\chi(\omega)$ of Unit 2, [Hour 14](../../unit-2-classical-mechanics/hours/hour-14-forced-oscillations-with-friction.md). Using your page of conventions, show that $4kT \operatorname{Re} Z(f)$ can be rewritten in terms of $\operatorname{Im} \chi(2\pi f)$. So the voltage fluctuations at a frequency are set by how much the circuit absorbs at that frequency.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-39-only-dissipation-makes-noise.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-39.md`. Neither file appears on the site.
