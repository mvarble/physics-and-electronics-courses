# Unit 3, Hours 26–29: Magnetic materials and the inductor

These are Hours 26 to 29 of Unit 3, Electromagnetism, the four reading hours of Part 6, Magnetic materials and the inductor. The review hour that closes the part is [Hour 30: Review of Part 6, Magnetic materials and the inductor](hour-30-review-of-part-6.md). The unit is read in Griffiths, *Introduction to Electrodynamics*, 3rd edition (1999), cited below by its section numbers. Those numbers were checked against a 3rd-edition contents list, which stops at sections, so subsections are named by topic. No problem numbers are cited, because no 3rd-edition problem list was found. The pace is about one section an hour, which is brisk for Griffiths, so expect some hours to run long.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 2's oral, so that the split reflects what you found hard.

The previous hour is [Hour 25: Review of Part 5, Currents and magnetic fields](hour-25-review-of-part-5.md), and the next is [Hour 30: Review of Part 6, Magnetic materials and the inductor](hour-30-review-of-part-6.md).

## The question

What does an iron core do to an inductor, and why does it saturate?

## The history

Weiss's domains (1907) explained ferromagnetism, though not why it exists at all; that needs quantum mechanics.

## The reading for these hours

In order, the four hours cover the following.

1. Read 6.1 and 6.2, on magnetization and the field of a magnetized object.
2. Read 6.3, "The auxiliary field $\mathbf{H}$."
3. Read 6.4, "Linear and nonlinear media."
4. Spend one hour on the inductor capstone.

**Key problem (the toroid and its core).** A toroid of $N$ turns has a rectangular cross-section with inner radius $a$, outer radius $b$ and height $h$.

1. Use Ampère's law to find $B$ inside, and show that its inductance without a core is $L = (\mu_0 N^2 h/2\pi) \ln(b/a)$.
2. Fill it with a linear core of permeability $\mu$, and show that $L$ scales by $\mu/\mu_0$.
3. For a nonlinear core, the current sets $H$ through Ampère's law for $H$, and the core responds with $B(H)$. Show that the work the source does per unit volume of core, as the current changes, is $H \, \mathrm{d}B$. Conclude that over one cycle of an AC current the energy lost per unit volume is $\oint H \, \mathrm{d}B$, the area of the $B$–$H$ loop, which is the hysteresis loss.

## Where your work goes

Your notes for each hour go in [`work/unit-3-electromagnetism/notes/`](../../work/unit-3-electromagnetism/notes/), in files named by the hour and topic, such as `hour-26-magnetic-materials-and-the-inductor.md`, and your write-up of each hour's exercises goes in `work/unit-3-electromagnetism/answers/`, in a file named by the hour, such as `hour-26.md`. None of these files appear on the site.
