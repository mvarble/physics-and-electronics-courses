# Unit 1, Hour 5: Absolute temperature and Nyquist's argument

This is Hour 5 of Unit 1, Thermodynamics, and the third of the four reading hours of Part 1, The first and second laws, which takes Hours 3 to 6 and closes with a review in Hour 7. The unit is read in Fermi's *Thermodynamics* (Dover), which is cited by chapter and section title because the Dover contents list is unnumbered.

The previous hour is [Hour 4: The second law and the Carnot cycle](hour-04-the-second-law-and-the-carnot-cycle.md), and the next is [Hour 6: The Clausius inequality and entropy](hour-06-the-clausius-inequality-and-entropy.md).

## The question

Why can't heat be turned into work for free, and why does that force a resistor to make noise?

## The reading

Read the sections of Fermi's chapter III on absolute thermodynamic temperature and on thermal engines.

**Problem (Nyquist's argument, 1928).** Model resistor $i$, for $i = 1$ and $2$, as a noiseless resistance $R_i$ in series with a random EMF whose one-sided power spectral density is $S_i(f)$, in $\mathrm{V^2/Hz}$. The two resistors may be made of different materials, and both are at temperature $T$. Connect them in a single series loop that also contains a lossless reactance $X(f)$, such as an ideal series LC filter, which stores energy but dissipates none.

1. Assume the two EMFs are independent. Show that the power delivered by resistor 1 to resistor 2 in a band $\mathrm{d}f$ is $S_1(f) R_2 \, \mathrm{d}f / |R_1 + R_2 + iX(f)|^2$, and write the power delivered back.
2. A persistent net flow of heat from one resistor to the other would make it slightly warmer, and the flow would then run from a colder body to a hotter one. Use this and Clausius's statement to show that the net power must vanish for every choice of $X$.
3. By choosing $X$ to pass a narrow band around any frequency $f$ and block the rest, conclude that $S_1(f)/R_1 = S_2(f)/R_2$ for every $f$. So $S(f)/R$ is a universal function $g(f, T)$, the same for every material. Unit 4 finds $g = 4kT$.

## Where your work goes

Your notes for this hour go in [`work/unit-1-thermodynamics/notes/`](../../work/unit-1-thermodynamics/notes/), in a file named by the hour and topic, such as `hour-05-absolute-temperature-and-nyquists-argument.md`, and your write-up of its exercises goes in `work/unit-1-thermodynamics/answers/hour-05.md`. Neither file appears on the site.
