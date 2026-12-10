# Unit 4, Hour 34: Dissipation and the fluctuating force

This is Hour 34 of Unit 4, Statistical mechanics and noise, and the fourth of the four reading hours of Part 7, The resistor as a black body, which takes Hours 31 to 34 and closes with a review in Hour 35. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 33: Brownian motion and Einstein's relation](hour-33-brownian-motion-and-einsteins-relation.md), and the next is [Hour 35: Review of Part 7, The resistor as a black body](hour-35-review-of-part-7.md).

## The question

How much noise does a resistor make, and why is it exactly $4kTR$?

## The reading

Read the sections of Reif chapter 15 on the relation between dissipation and the fluctuating force, and on correlation functions and the friction constant.

**Problem (the Green–Kubo form).** Let the random force $F(t)$ in the Langevin equation be stationary with autocorrelation $K(t) = \langle F(0) F(t) \rangle$, and suppose $K$ decays much faster than the velocity relaxes.

1. Following Reif chapter 15, show that $\gamma = (1/2kT) \int_{-\infty}^{\infty} K(t) \, \mathrm{d}t$.
2. The resistor version replaces the force by the noise EMF $e(t)$ in the resistor's Thévenin model. Using $\langle e^2 \rangle = 4kTR \, \Delta f$ as a one-sided density, show that $R = (1/2kT) \int_{-\infty}^{\infty} \langle e(0) e(t) \rangle \, \mathrm{d}t$. So a resistance is a time integral of its own equilibrium fluctuations.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-34-dissipation-and-the-fluctuating-force.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-34.md`. Neither file appears on the site.
