# Unit 4, Hours 16–19: Equipartition and the noise on a capacitor

These are Hours 16 to 19 of Unit 4, Statistical mechanics and noise, the four reading hours of Part 4, Equipartition and the noise on a capacitor. The review hour that closes the part is [Hour 20: Review of Part 4, Equipartition and the noise on a capacitor](hour-20-review-of-part-4.md). The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 3's oral, so that the split reflects what you found hard.

The previous hour is [Hour 15: Review of Part 3, The canonical distribution](hour-15-review-of-part-3.md), and the next is [Hour 20: Review of Part 4, Equipartition and the noise on a capacitor](hour-20-review-of-part-4.md).

## The question

Why does every quadratic degree of freedom get $\tfrac12 kT$, and what does that make the noise on a capacitor?

## The history

Maxwell's velocity distribution (1860) and the puzzles of equipartition troubled the 19th century.

## The reading for these hours

In order, the four hours cover the following.

1. Read Reif chapter 7, "Simple applications of statistical mechanics," which covers partition functions, the ideal gas, equipartition, paramagnetism and the Maxwell velocity distribution.

**Key problem ($kT/C$).** Put an LC circuit in contact with a bath at temperature $T$, and give its phase space $(q, \Phi)$ the canonical density proportional to $\exp(-H/kT)$, with $H = \Phi^2/(2L) + q^2/(2C)$ from Unit 2.

1. Show that $q$ and $\Phi$ are independent Gaussians, and that $\langle V^2 \rangle = kT/C$ and $\langle I^2 \rangle = kT/L$, where $V = q/C$ and $I = \Phi/L$.
2. Note that $L$ has dropped out of $\langle V^2 \rangle$. Evaluate $\sqrt{kT/C}$ for $C = 1\ \mathrm{pF}$ at 300 K, and check that it is 64 µV.

## Where your work goes

Your notes for each hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in files named by the hour and topic, such as `hour-16-equipartition-and-the-noise-on-a-capacitor.md`, and your write-up of each hour's exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/`, in a file named by the hour, such as `hour-16.md`. None of these files appear on the site.
