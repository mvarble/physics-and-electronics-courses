# Unit 4, Hour 48: The variance that doesn't converge

This is Hour 48 of Unit 4, Statistical mechanics and noise, and the third of the four reading hours of Part 10, Long memory, and Allan's fix, which takes Hours 46 to 49 and closes with a review in Hour 50. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 47: Telegraph noise and McWhorter's $1/f$](hour-47-telegraph-noise-and-mcwhorters-1-f.md), and the next is [Hour 49: The Allan variance](hour-49-the-allan-variance.md).

## The question

Where does $1/f$ noise come from, and how do you measure a process whose variance never converges?

## The reading

This hour has no reading.

**Problem (the variance that doesn't converge).** Let a stationary process have one-sided spectrum $S(f) = h/f$ for $f_\ell \le f \le f_h$ and 0 outside, with $f_\ell$ far below $1/T$. A record of length $T$, with its own mean subtracted, is insensitive to frequencies below about $1/T$. Show that the expected sample variance of the record is approximately $h \ln(f_h T)$, so that it grows without bound as $T$ grows, while the true variance $h \ln(f_h/f_\ell)$ depends on a cutoff you can't observe.

**Open question.** Hooge's empirical law, $S_R/R^2 = \alpha/(Nf)$, says that the relative resistance noise of a sample falls as one over its number of carriers $N$, and it is usually read as a fluctuation in mobility in the bulk. McWhorter's model is a fluctuation in carrier number at a surface. What would you measure on two devices to tell the two apart, and which one predicts that a cleaner device is quieter?

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-48-the-variance-that-doesnt-converge.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-48.md`. Neither file appears on the site.
