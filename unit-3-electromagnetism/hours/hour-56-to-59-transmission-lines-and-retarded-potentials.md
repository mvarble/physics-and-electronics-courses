# Unit 3, Hours 56–59: Transmission lines and retarded potentials

These are Hours 56 to 59 of Unit 3, Electromagnetism, the four reading hours of Part 12, Transmission lines and retarded potentials. The review hour that closes the part is [Hour 60: Review of Part 12, Transmission lines and retarded potentials](hour-60-review-of-part-12.md). The unit is read in Griffiths, *Introduction to Electrodynamics*, 3rd edition (1999), cited below by its section numbers. Those numbers were checked against a 3rd-edition contents list, which stops at sections, so subsections are named by topic. No problem numbers are cited, because no 3rd-edition problem list was found. The pace is about one section an hour, which is brisk for Griffiths, so expect some hours to run long.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 2's oral, so that the split reflects what you found hard.

The previous hour is [Hour 55: Review of Part 11, Guided waves and the transmission line](hour-55-review-of-part-11.md), and the next is [Hour 60: Review of Part 12, Transmission lines and retarded potentials](hour-60-review-of-part-12.md).

## The question

How do potentials carry the news that a charge moved?

## The history

Coaxial cable was patented at AT&T in 1929.

## The reading for these hours

In order, the four hours cover the following.

1. Spend one hour on the transmission-line capstone, part two.
2. Read 10.1, "The potential formulation."
3. Read 10.2, "Continuous distributions," for the retarded potentials.
4. Skim 10.3, "Point charges."

**Key problem 1 (reflections).** A line of impedance $Z_0$ ends in a load $Z_L$. Write the voltage on the line as an incident wave plus a reflected wave, and show that the ratio of their amplitudes at the load is $\Gamma = (Z_L - Z_0)/(Z_L + Z_0)$. Find $\Gamma$ for an open circuit, a short circuit and a matched load.

**Key problem 2 (the quarter-wave transformer).** Show that a line of impedance $Z_1$ and length $\lambda/4$ terminated in $Z_L$ presents an input impedance $Z_1^2/Z_L$. Conclude that it matches $Z_L$ to $Z_0$ when $Z_1 = \sqrt{Z_0 Z_L}$, and find $Z_1$ for matching a $50\ \Omega$ line to a $75\ \Omega$ load.

**Key problem 3 (why $50\ \Omega$).** For air-filled coax with outer radius $b$ fixed, $Z_0 = 60 \ln(b/a)\ \Omega$.

1. The conductor loss per unit length is proportional to $(1/a + 1/b)/\ln(b/a)$. Minimize it over $a$, and show that the optimum is at $b/a \approx 3.59$, or $Z_0 \approx 77\ \Omega$.
2. The power the line can carry before the field at the inner conductor reaches breakdown is proportional to $a^2 \ln(b/a)$. Maximize it over $a$, and show that the optimum is at $b/a = \sqrt{e}$, or $Z_0 = 30\ \Omega$.
3. The $50\ \Omega$ standard is a compromise between these. Compute the loss and the power handling at $50\ \Omega$ as fractions of their optima.

## Where your work goes

Your notes for each hour go in [`work/unit-3-electromagnetism/notes/`](../../work/unit-3-electromagnetism/notes/), in files named by the hour and topic, such as `hour-56-transmission-lines-and-retarded-potentials.md`, and your write-up of each hour's exercises goes in `work/unit-3-electromagnetism/answers/`, in a file named by the hour, such as `hour-56.md`. None of these files appear on the site.
