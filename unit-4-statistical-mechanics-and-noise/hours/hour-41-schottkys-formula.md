# Unit 4, Hour 41: Schottky's formula

This is Hour 41 of Unit 4, Statistical mechanics and noise, and the first of the four reading hours of Part 9, Charge comes in lumps, which takes Hours 41 to 44 and closes with a review in Hour 45. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 40: Review of Part 8, Fluctuation–dissipation](hour-40-review-of-part-8.md), and the next is [Hour 42: Binomial shot noise](hour-42-binomial-shot-noise.md).

## The question

What does the graininess of charge add to a current, and what can the counting statistics tell you about a conductor?

## The history

Schottky predicted shot noise in vacuum tubes in 1918. Levitov and Lesovik's full counting statistics (1993) turned it into a large-deviations problem, which is where your dissertation meets the physics directly.

## The reading

This hour has no reading.

**Problem 1 (Schottky's formula).** Let electrons of charge $q$ cross a vacuum tube at the times of a Poisson process of rate $\nu$, each contributing a current pulse $q \, h(t)$ with $\int h = 1$ and duration much shorter than $1/f$. Use Campbell's theorem to show that the mean current is $I = q\nu$ and that the one-sided spectral density of the current fluctuations at low frequency is $2qI$. Evaluate $\sqrt{2qI}$ at $I = 1\ \mathrm{mA}$ and check that it is about 18 $\mathrm{pA}/\sqrt{\mathrm{Hz}}$.

**Problem 2 (the diode's factor of 2).** An ideal diode carries $I = I_s(e^{qV/kT} - 1)$, which is the difference between a forward current $I_s e^{qV/kT}$ and a reverse current $I_s$, each made of independent crossings.

1. Show that the diode's small-signal conductance is $1/r = q(I + I_s)/kT$.
2. Treat the two opposing currents as independent shot-noise sources, and show that the total current noise is $2q(I + 2I_s)$.
3. At zero bias, show that this equals $4kT/r$, the thermal noise of a resistor $r$, as the second law requires. At strong forward bias, show that it is half of $4kT/r$. Explain the factor of 2: a forward-biased diode is not in equilibrium, so Nyquist's theorem doesn't apply to it.

This also settles the open question from Unit 1, [Hour 7](../../unit-1-thermodynamics/hours/hour-07-review-of-part-1.md), about a diode rectifying its own thermal noise.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-41-schottkys-formula.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-41.md`. Neither file appears on the site.
