# Unit 3, Hours 61–64: Radiation and antennas

These are Hours 61 to 64 of Unit 3, Electromagnetism, the four reading hours of Part 13, Radiation and antennas. The review hour that closes the part is [Hour 65: Review of Part 13, Radiation and antennas](hour-65-review-of-part-13.md). The unit is read in Griffiths, *Introduction to Electrodynamics*, 3rd edition (1999), cited below by its section numbers. Those numbers were checked against a 3rd-edition contents list, which stops at sections, so subsections are named by topic. No problem numbers are cited, because no 3rd-edition problem list was found. The pace is about one section an hour, which is brisk for Griffiths, so expect some hours to run long.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 2's oral, so that the split reflects what you found hard.

The previous hour is [Hour 60: Review of Part 12, Transmission lines and retarded potentials](hour-60-review-of-part-12.md), and the next is [Hour 65: Review of Part 13, Radiation and antennas](hour-65-review-of-part-13.md).

## The question

How does an antenna turn current into radiation, and what is radiation resistance?

## The history

Hertz made and detected radio waves in 1887 and 1888. Larmor's formula (1897) describes the radiation that dooms the classical atom of Unit 2.

## The reading for these hours

In order, the four hours cover the following.

1. Read 11.1, "Dipole radiation," over two hours: electric dipole radiation first, then magnetic.
2. Read 11.2, "Point charges," for the Larmor formula.
3. Spend one hour on the antenna capstone.

**Key problem 1 (radiation resistance).** For a short dipole of length $d \ll \lambda$ carrying a uniform current $I_0 \cos \omega t$, use Griffiths 11.1 to find the time-averaged radiated power, and show that the radiation resistance, defined by $P = \tfrac12 I_0^2 R_{\mathrm{rad}}$, is $80\pi^2(d/\lambda)^2\ \Omega$.

**Key problem 2 (the half-wave dipole).** Assume a half-wave dipole carries the current $I(z) = I_0 \cos(kz)$ for $|z| \le \lambda/4$. Superpose the far fields of its elements, integrate the radiated power over the sphere, and show that $R_{\mathrm{rad}} = 30 \operatorname{Cin}(2\pi)\ \Omega$, where $\operatorname{Cin}(x) = \int_0^x (1 - \cos t)/t \, \mathrm{d}t$. Evaluate $\operatorname{Cin}(2\pi)$ numerically to get about $73\ \Omega$.

**Key problem 3 (a GNSS antenna).** The GPS L1 carrier is at 1575.42 MHz. Compute $\lambda$ and the length of a half-wave dipole. A patch antenna on a ceramic of relative permittivity $\varepsilon_r$ resonates when its side is roughly $\lambda/(2\sqrt{\varepsilon_r})$. Find that length for $\varepsilon_r = 20$, and compare it with the 25 mm square patches common on GNSS receivers.

## Where your work goes

Your notes for each hour go in [`work/unit-3-electromagnetism/notes/`](../../work/unit-3-electromagnetism/notes/), in files named by the hour and topic, such as `hour-61-radiation-and-antennas.md`, and your write-up of each hour's exercises goes in `work/unit-3-electromagnetism/answers/`, in a file named by the hour, such as `hour-61.md`. None of these files appear on the site.
