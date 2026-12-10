# Unit 4, Hour 36: A page of conventions

This is Hour 36 of Unit 4, Statistical mechanics and noise, and the first of the four reading hours of Part 8, Fluctuation–dissipation, which takes Hours 36 to 39 and closes with a review in Hour 40. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 35: Review of Part 7, The resistor as a black body](hour-35-review-of-part-7.md), and the next is [Hour 37: Two derivations of Nyquist's theorem](hour-37-two-derivations-of-nyquists-theorem.md).

## The question

Why does only dissipation make noise, and what is an RC circuit as a random process?

## The history

Callen and Welton proved the general fluctuation–dissipation theorem in 1951. Wiener (1930) and Khintchine (1934) independently tied a process's spectrum to its autocorrelation.

## The reading

Read the sections of Reif chapter 15 on Fourier analysis of random functions, on ensemble and time averages, and on the Wiener–Khintchine relations.

**Problem (a page of conventions).** Write one page that fixes, for the rest of the course, the definitions of the autocorrelation $R(\tau)$, the two-sided spectral density $S(\omega)$ and the one-sided density $S_1(f)$, and the Fourier convention that links them. Then prove the Wiener–Khintchine theorem in your convention for a stationary process with integrable $R$, and derive the factor that converts one to the other. For example, with $S(\omega) = \int R(\tau) e^{-i\omega\tau} \, \mathrm{d}\tau$, show that $S_1(f) = 2S(2\pi f)$. Finally, write $4kTR$ in all three forms and check that each integrates to the same variance over a band.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-36-a-page-of-conventions.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-36.md`. Neither file appears on the site.
