# Unit 4, Hour 47: Telegraph noise and McWhorter's $1/f$

This is Hour 47 of Unit 4, Statistical mechanics and noise, and the second of the four reading hours of Part 10, Long memory, and Allan's fix, which takes Hours 46 to 49 and closes with a review in Hour 50. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 46: The one-third suppression](hour-46-the-one-third-suppression.md), and the next is [Hour 48: The variance that doesn't converge](hour-48-the-variance-that-doesnt-converge.md).

## The question

Where does $1/f$ noise come from, and how do you measure a process whose variance never converges?

## The reading

This hour has no reading.

**Problem 1 (the random telegraph signal).** A signal switches between 0 and 1, leaving 0 at rate $\lambda_+$ and leaving 1 at rate $\lambda_-$. Find its stationary autocovariance, show that it decays as $e^{-(\lambda_+ + \lambda_-)\lvert t \rvert}$, and show that its spectrum is Lorentzian with corner frequency $(\lambda_+ + \lambda_-)/2\pi$.

**Problem 2 (McWhorter's model).** A trap at depth $x$ in an oxide has relaxation time $\tau = \tau_0 e^{2\kappa x}$, which Unit 5 derives from tunneling. Let $x$ be uniform on $[x_1, x_2]$, so that $\ln \tau$ is uniform on $[\ln \tau_1, \ln \tau_2]$.

1. Superpose the traps' Lorentzians, each normalized to the same variance, and show that $S(f) \propto 1/f$ for $1/(2\pi\tau_2) \ll f \ll 1/(2\pi\tau_1)$.
2. Show that $S(f)$ flattens to a constant below $1/(2\pi\tau_2)$ and falls as $1/f^2$ above $1/(2\pi\tau_1)$.

**Problem 3 (a datasheet).** On the voltage-noise density plot of an op amp you use, read off the white noise floor and the frequency at which the $1/f$ part equals it, which is the $1/f$ corner.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-47-telegraph-noise-and-mcwhorters-1-f.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-47.md`. Neither file appears on the site.
