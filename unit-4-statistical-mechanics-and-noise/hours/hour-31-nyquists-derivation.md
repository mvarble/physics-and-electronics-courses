# Unit 4, Hour 31: Nyquist's derivation

This is Hour 31 of Unit 4, Statistical mechanics and noise, and the first of the four reading hours of Part 7, The resistor as a black body, which takes Hours 31 to 34 and closes with a review in Hour 35. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 30: Review of Part 6, Transport and thermionic emission](hour-30-review-of-part-6.md), and the next is [Hour 32: The quantum correction and the noise floor](hour-32-the-quantum-correction-and-the-noise-floor.md).

## The question

How much noise does a resistor make, and why is it exactly $4kTR$?

## The history

Johnson measured the noise at Bell Labs and Nyquist derived it, in back-to-back *Physical Review* papers in 1928. Einstein's 1905 paper on Brownian motion had already tied fluctuation to friction; read Baggott chapter 2 again for its place in that year.

## The reading

This hour has no reading. It is a reconstruction that uses your transmission-line notes from Unit 3.

**Problem (Nyquist's derivation).** Two resistors $R$ at temperature $T$ are joined by a lossless line of impedance $Z_0 = R$ and length $\ell$, so each resistor is a matched termination.

1. Short both ends of the line at once, trapping its waves. Show that the line's modes have frequencies $f_n = nv/(2\ell)$, so there are $2\ell/v$ modes per hertz.
2. Give each mode the mean energy $kT$ from equipartition, and argue that half of it travels each way. Show that the power each resistor sends into the line in a band $\Delta f$ is $kT \, \Delta f$.
3. Model each resistor as a noise EMF $e$ in series with $R$. Show that the power it delivers into a matched load is $\langle e^2 \rangle/(4R)$, and conclude that $\langle e^2 \rangle = 4kTR \, \Delta f$.
4. Evaluate $\sqrt{4kTR}$ for $R = 1\ \mathrm{k\Omega}$ at 300 K, which is about 4.1 $\mathrm{nV}/\sqrt{\mathrm{Hz}}$, and the RMS noise over a 20 kHz band, which is about 0.58 µV.

This fills in the $g = 4kT$ that Unit 1's version of Nyquist's argument left open.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-31-nyquists-derivation.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-31.md`. Neither file appears on the site.
