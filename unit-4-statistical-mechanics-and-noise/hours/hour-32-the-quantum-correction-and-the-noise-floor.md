# Unit 4, Hour 32: The quantum correction and the noise floor

This is Hour 32 of Unit 4, Statistical mechanics and noise, and the second of the four reading hours of Part 7, The resistor as a black body, which takes Hours 31 to 34 and closes with a review in Hour 35. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 31: Nyquist's derivation](hour-31-nyquists-derivation.md), and the next is [Hour 33: Brownian motion and Einstein's relation](hour-33-brownian-motion-and-einsteins-relation.md).

## The question

How much noise does a resistor make, and why is it exactly $4kTR$?

## The reading

This hour has no reading.

**Problem 1 (where $kT$ stops being right).** Replace $kT$ by Planck's $hf/(e^{hf/kT} - 1)$ as the energy per mode.

1. Find $x = hf/kT$ at which $x/(e^x - 1) = 0.9$, and from it the frequency at which the classical formula is 10% too high, at 300 K and at 4 K.
2. The noise lecture quotes 6 THz as the frequency where quantum effects set in at room temperature. Show that this is $kT/h$ at 300 K, and explain how it relates to your answer to part 1.

**Problem 2 (the thermal noise floor).** Show that $kT$ at 290 K is $-174\ \mathrm{dBm/Hz}$. The minimum received power of the GPS L1 C/A signal is specified at about $-128.5$ dBm. Compute the thermal noise power in a 2 MHz band at 290 K, and find how many decibels the signal sits below it.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-32-the-quantum-correction-and-the-noise-floor.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-32.md`. Neither file appears on the site.
