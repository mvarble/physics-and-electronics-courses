# Unit 3, Hours 51–54: Guided waves and the transmission line

These are Hours 51 to 54 of Unit 3, Electromagnetism, the four reading hours of Part 11, Guided waves and the transmission line. The review hour that closes the part is [Hour 55: Review of Part 11, Guided waves and the transmission line](hour-55-review-of-part-11.md). The unit is read in Griffiths, *Introduction to Electrodynamics*, 3rd edition (1999), cited below by its section numbers. Those numbers were checked against a 3rd-edition contents list, which stops at sections, so subsections are named by topic. No problem numbers are cited, because no 3rd-edition problem list was found. The pace is about one section an hour, which is brisk for Griffiths, so expect some hours to run long.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 2's oral, so that the split reflects what you found hard.

The previous hour is [Hour 50: Review of Part 10, Electromagnetic waves](hour-50-review-of-part-10.md), and the next is [Hour 55: Review of Part 11, Guided waves and the transmission line](hour-55-review-of-part-11.md).

## The question

Why is nearly every RF cable $50\ \Omega$?

## The history

Kelvin worked out the theory of the 1858 transatlantic telegraph cable, and Heaviside wrote the telegrapher's equations in the 1880s.

## The reading for these hours

In order, the four hours cover the following.

1. Read the rest of 9.4, on dispersion.
2. Read 9.5, "Guided waves," over two hours: wave guides first, then the coaxial line.
3. Spend one hour on the transmission-line capstone, part one.

**Key problem (the telegrapher's equations).** Model a lossless line as a chain of segments of length $\Delta z$, each with series inductance $L \, \Delta z$ and shunt capacitance $C \, \Delta z$, where $L$ and $C$ are per unit length.

1. Take $\Delta z \to 0$ to get $\partial V/\partial z = -L \, \partial I/\partial t$ and $\partial I/\partial z = -C \, \partial V/\partial t$, and show that $V$ obeys the wave equation with speed $1/\sqrt{LC}$.
2. Show that a wave travelling in one direction has $V/I = \sqrt{L/C} = Z_0$.
3. For a coaxial line with inner radius $a$, outer radius $b$ and a dielectric of permittivity $\varepsilon$, compute $L$ and $C$ per unit length from the fields of Griffiths 9.5, and show that $Z_0 = (1/2\pi)\sqrt{\mu/\varepsilon} \ln(b/a)$ and that the speed is $1/\sqrt{\mu\varepsilon}$.

## Where your work goes

Your notes for each hour go in [`work/unit-3-electromagnetism/notes/`](../../work/unit-3-electromagnetism/notes/), in files named by the hour and topic, such as `hour-51-guided-waves-and-the-transmission-line.md`, and your write-up of each hour's exercises goes in `work/unit-3-electromagnetism/answers/`, in a file named by the hour, such as `hour-51.md`. None of these files appear on the site.
