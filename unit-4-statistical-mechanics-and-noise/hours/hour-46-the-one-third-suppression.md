# Unit 4, Hour 46: The one-third suppression

This is Hour 46 of Unit 4, Statistical mechanics and noise, and the first of the four reading hours of Part 10, Long memory, and Allan's fix, which takes Hours 46 to 49 and closes with a review in Hour 50. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 45: Review of Part 9, Charge comes in lumps](hour-45-review-of-part-9.md), and the next is [Hour 47: Telegraph noise and McWhorter's $1/f$](hour-47-telegraph-noise-and-mcwhorters-1-f.md).

## The question

Where does $1/f$ noise come from, and how do you measure a process whose variance never converges?

## The history

Johnson saw flicker noise in vacuum tubes in 1925. McWhorter's trap model came in 1957 and Hooge's empirical law in 1969. Allan, working on atomic clocks, proposed his variance in 1966.

## The reading

This hour has no reading.

**Problem (the one-third suppression).** For a diffusive wire, the density of transmission eigenvalues is $\rho(T) \propto 1/(T\sqrt{1 - T})$ on $(0, 1)$. This density isn't integrable at $T = 0$, but the closed channels near $T = 0$ carry no current and no noise, so only the integrals weighted by $T$ matter. Show that $F = \int T(1 - T)\rho(T) \, \mathrm{d}T / \int T\rho(T) \, \mathrm{d}T = 1/3$, which is Beenakker and Büttiker's result.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-46-the-one-third-suppression.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-46.md`. Neither file appears on the site.
