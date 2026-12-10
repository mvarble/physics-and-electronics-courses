# Unit 4, Hour 52: Reading the plot

This is Hour 52 of Unit 4, Statistical mechanics and noise, and the second of the four reading hours of Part 11, Your own IMU, and the retelling, which takes Hours 51 to 54 and closes with a review in Hour 55. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 51: Your own Allan deviation](hour-51-your-own-allan-deviation.md), and the next is [Hour 53: A review of thermal noise](hour-53-a-review-of-thermal-noise.md).

## The question

Can you read your own sensor's noise physics off a plot, and tell the whole story from memory?

## The reading

This hour has no reading.

**Problem 1 (reading the plot).** From [Hour 51](hour-51-your-own-allan-deviation.md)'s plot, read the angle random walk as $\sigma(1\ \mathrm{s})$ on the $-\tfrac12$ slope, the bias instability from the flat floor using the 0.664 factor from [Hour 49](hour-49-the-allan-variance.md), and the rate random walk from the $+\tfrac12$ slope at $\tau = 3\ \mathrm{s}$. Compare all three with the datasheet, converting units as needed.

**Problem 2 (McWhorter in reverse).** A factor graph can't hold a $1/f$ process directly, but it can hold a sum of first-order Gauss–Markov states. Take $K$ such states with time constants spaced by a factor $r$, $\tau_k = \tau_0 r^k$, and variances chosen so that their Lorentzians match a $1/f$ spectrum as in [Hour 47](hour-47-telegraph-noise-and-mcwhorters-1-f.md)'s problem. Compute the Allan deviation of the sum numerically for $r = 10$ and $r = \sqrt{10}$. Find the smallest number of states per decade of $\tau$ that keeps the Allan deviation within $\pm 10\%$ of flat across one decade.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-52-reading-the-plot.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-52.md`. Neither file appears on the site.
