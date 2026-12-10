# Unit 4, Hour 35: Review of Part 7, The resistor as a black body

This is Hour 35 of Unit 4, Statistical mechanics and noise. It is the review hour that closes Part 7, The resistor as a black body, and it comes after Hours 31 to 34.

The previous hour is [Hour 34: Dissipation and the fluctuating force](hour-34-dissipation-and-the-fluctuating-force.md), and the next is [Hour 36: A page of conventions](hour-36-a-page-of-conventions.md).

## The question

How much noise does a resistor make, and why is it exactly $4kTR$?

## How the hour runs

This hour is an office hour. If you have a tutor, it is the hour you meet them. If you work alone, write your questions down first, take the quiz closed-book, and write a paragraph on the open question.

The hour runs fifteen minutes on your questions, twenty minutes on a quiz, fifteen minutes on discussion and ten minutes previewing the next part.

The quiz covers Nyquist's derivation in five spoken steps, the factor of 4, $-174\ \mathrm{dBm/Hz}$, Einstein's relation and the Green–Kubo form.

**Open question for the discussion.** A GPS signal arrives about 20 dB below the thermal noise in its band, yet receivers track it. The usual figure of merit is $C/N_0$, the carrier power over the noise density, in dB-Hz. How does integrating the correlator output over time $T$ recover a signal that sits below the noise, what limits how long you can integrate, and where in the receiver does $kT$ actually set the floor?

If you've finished the part's four reading hours, this review hour may offer two optional tangents. The first is the original pair of papers, J. B. Johnson, "Thermal Agitation of Electricity in Conductors," *Physical Review* 32, 97 (1928), and H. Nyquist, "Thermal Agitation of Electric Charge in Conductors," *Physical Review* 32, 110 (1928), read together. The second is Einstein's 1905 Brownian motion paper in *Annalen der Physik*.

## Where this shows up in electronics

This part derives the most quoted number in low-noise design, $4kTR$, which is 4 $\mathrm{nV}/\sqrt{\mathrm{Hz}}$ for a 1 $\mathrm{k\Omega}$ resistor, and the thermal noise floor of $-174\ \mathrm{dBm/Hz}$. [Hour 32](hour-32-the-quantum-correction-and-the-noise-floor.md)'s exercise puts a GPS L1 C/A signal on that scale, below the thermal noise in its own band.

## Where your work goes

The quiz, your answers and the record of the discussion go in [`work/unit-4-statistical-mechanics-and-noise/office-hours/`](../../work/unit-4-statistical-mechanics-and-noise/office-hours/), in a file named by the date of the meeting. None of these files appear on the site. After the hour, Claude writes what we worked out into this hour's classroom section, `unit-4-statistical-mechanics-and-noise/classroom/hour-35-review-of-part-7.md`, and the site shows it beside this page.
