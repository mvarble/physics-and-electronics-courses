# Physics and Electronics: Course Plan

This plan was written on December 2, 2026 and split into weekly pages on December 8, 2026. This file is now the index: it holds what applies to the whole course and links to one page per week. Each weekly page stands on its own, with the week's question, its history, every reading session, the Sunday office hour and where the week shows up in electronics.

## Why this order

The course follows the core of a university physics degree (thermal physics, classical mechanics, two semesters of electromagnetism, statistical mechanics, then quantum mechanics), each subject building on the one before. It also runs roughly in historical order, from Carnot's steam engines in 1824 to the quantum theory of solids around 1930.

## The goal

The goal is fluency in physics deep enough that electronics feels intuitive, with the history alongside. Concretely, by the end of each unit you should be able to do three things without notes: derive its core results from a blank page; say who found each one, when, and what problem they were stuck on; and point to where it shows up on a circuit board or a datasheet.

The noise lecture is a sample of what owning a story looks like. It's the capstone of Unit 4, where you'll have every tool it needs.

At your level the hard part is the unknown unknowns, so the plan sets the questions. Every week opens with the question it answers, and a short history note on who answered it first.

## How the weeks work

There are four reading sessions a week, Monday to Thursday at 8 PM Pacific, each an hour long. The office hour is on Sunday at 9 AM, after the week's four sessions, and it runs fifteen minutes on your questions, twenty minutes on a quiz, fifteen minutes on discussion and ten minutes previewing next week.

Make up a missed session on Friday or Saturday if you can. If you can't, it moves to the next week and the whole schedule slides a week, rather than doubling up, and I'll re-date the plan when that happens.

I propose the tangent readings, not you, and only at an office hour where you've finished the week's four sessions. If you're behind, the discussion slot goes to catching up and no tangent is offered. If you fall more than a week behind, we re-plan the unit rather than squeeze it.

Keep a single notebook of derivations. Most of the exercises are derivations, and that notebook is what you'll retell from at the end of each unit.

Every exercise in the plan is one of two kinds, and is labelled as such. A **problem** has a precise statement, well-defined objects and an answer you can check, and its parts are numbered when there are several. An **open question** is an idea to mull over, with no single answer expected; most of them are for the Sunday discussion. Nothing in between belongs here: if an exercise reads as a short question whose meaning or answer is unclear, flag it and it gets rewritten as one or the other.

## Classroom sections

Each week gets a classroom section after its office hour, in the unit's `classroom/` folder, named exactly like the week's page. It is the story of what we worked out in the discussion, retold the way a professor revisits the textbook at the board, so that you can come back to it months later and follow it without the context of the hour. The raw record of the hour stays in `work/` and never appears on the site. When a later discussion changes the picture, I revise the earlier section rather than add a correction somewhere else.

Every section is written the same way:

1. **The question first.** It opens with the question the section answers, in a sentence or two.
2. **Short paragraphs.** Each paragraph makes one point in two to four sentences. There are no walls of text.
3. **Derivations a step at a time.** Each step of a derivation is its own display equation, and a sentence between steps says why the next step is taken. A step that is only algebra says so and is not dressed up.
4. **A figure where it helps.** A diagram of the cycle, the circuit or the field goes in when a picture carries the idea faster than words.
5. **A short close.** It ends with what was gained and where it leads, in a few sentences, often pointing at the electronics.

A section also says plainly where you got something right in your notes or answers, and where the discussion corrected it, without quoting the hour itself.

## How math is written

Math is written in LaTeX, between single dollar signs inline and double dollar signs for a display, so that it renders on the site and on GitHub alike. A display can be numbered by writing `@tag(name)` inside it, and cited as `[](eq:name)`; the numbering shows on the site only.

## The weeks

Every unit has the same shape: a question for each week, a history note, an electronics capstone, a review office hour, and an oral or written retelling at the end. The dates below assume nothing slips. Each missed week that isn't made up moves everything after it by a week, and the plan is re-dated when that happens.

### [Unit 1: Thermodynamics](unit-1-thermodynamics/README.md)

This unit runs from December 3 to December 20, 2026 and is read in Fermi.

- [Getting started](unit-1-thermodynamics/weeks/2026-12-03-getting-started.md) runs from December 3 to 6, 2026.
- [Week 1: The first and second laws](unit-1-thermodynamics/weeks/2026-12-07-week-1.md) runs from December 7 to 13, 2026.
- [Week 2: Entropy, the potentials and the battery](unit-1-thermodynamics/weeks/2026-12-14-week-2.md) runs from December 14 to 20, 2026.

### [Unit 2: Classical mechanics](unit-2-classical-mechanics/README.md)

This unit runs from December 21, 2026 to January 31, 2027 and is read in Landau and Lifshitz.

- [Week 1: Least action and conservation laws](unit-2-classical-mechanics/weeks/2026-12-21-week-1.md) runs from December 21 to 27, 2026.
- [Week 2: Orbits and scattering](unit-2-classical-mechanics/weeks/2026-12-28-week-2.md) runs from December 28 to January 3, 2027.
- [Week 3: Oscillations, with and without friction](unit-2-classical-mechanics/weeks/2027-01-04-week-3.md) runs from January 4 to 10, 2027.
- [Week 4: Hamilton's equations](unit-2-classical-mechanics/weeks/2027-01-11-week-4.md) runs from January 11 to 17, 2027.
- [Week 5: Phase space, Hamilton–Jacobi and adiabatic invariants](unit-2-classical-mechanics/weeks/2027-01-18-week-5.md) runs from January 18 to 24, 2027.
- [Week 6: The capstone and the Legendre bridge](unit-2-classical-mechanics/weeks/2027-01-25-week-6.md) runs from January 25 to 31, 2027.

### [Unit 3: Electromagnetism](unit-3-electromagnetism/README.md)

This unit runs from February 1 to May 9, 2027 and is read in Griffiths, *Introduction to Electrodynamics*.

- [Week 1: Charges and fields](unit-3-electromagnetism/weeks/2027-02-01-week-1.md) runs from February 1 to 7, 2027.
- [Week 2: Potential, energy and conductors](unit-3-electromagnetism/weeks/2027-02-08-week-2.md) runs from February 8 to 14, 2027.
- [Week 3: Boundary-value problems](unit-3-electromagnetism/weeks/2027-02-15-week-3.md) runs from February 15 to 21, 2027.
- [Week 4: Dielectrics and the capacitor](unit-3-electromagnetism/weeks/2027-02-22-week-4.md) runs from February 22 to 28, 2027.
- [Week 5: Currents and magnetic fields](unit-3-electromagnetism/weeks/2027-03-01-week-5.md) runs from March 1 to 7, 2027.
- [Week 6: Magnetic materials and the inductor](unit-3-electromagnetism/weeks/2027-03-08-week-6.md) runs from March 8 to 14, 2027.
- [Week 7: Induction](unit-3-electromagnetism/weeks/2027-03-15-week-7.md) runs from March 15 to 21, 2027.
- [Week 8: Maxwell's equations and energy flow](unit-3-electromagnetism/weeks/2027-03-22-week-8.md) runs from March 22 to 28, 2027.
- [Week 9: The lumped-circuit limit](unit-3-electromagnetism/weeks/2027-03-29-week-9.md) runs from March 29 to April 4, 2027.
- [Week 10: Electromagnetic waves](unit-3-electromagnetism/weeks/2027-04-05-week-10.md) runs from April 5 to 11, 2027.
- [Week 11: Guided waves and the transmission line](unit-3-electromagnetism/weeks/2027-04-12-week-11.md) runs from April 12 to 18, 2027.
- [Week 12: Transmission lines and retarded potentials](unit-3-electromagnetism/weeks/2027-04-19-week-12.md) runs from April 19 to 25, 2027.
- [Week 13: Radiation and antennas](unit-3-electromagnetism/weeks/2027-04-26-week-13.md) runs from April 26 to May 2, 2027.
- [Week 14: Relativity and the retelling](unit-3-electromagnetism/weeks/2027-05-03-week-14.md) runs from May 3 to 9, 2027.

### [Unit 4: Statistical mechanics and noise](unit-4-statistical-mechanics-and-noise/README.md)

This unit runs from May 10 to July 25, 2027 and is read in Reif.

- [Week 1: Counting microstates](unit-4-statistical-mechanics-and-noise/weeks/2027-05-10-week-1.md) runs from May 10 to 16, 2027.
- [Week 2: Why the second law holds](unit-4-statistical-mechanics-and-noise/weeks/2027-05-17-week-2.md) runs from May 17 to 23, 2027.
- [Week 3: The canonical distribution](unit-4-statistical-mechanics-and-noise/weeks/2027-05-24-week-3.md) runs from May 24 to 30, 2027.
- [Week 4: Equipartition and the noise on a capacitor](unit-4-statistical-mechanics-and-noise/weeks/2027-05-31-week-4.md) runs from May 31 to June 6, 2027.
- [Week 5: Quantum statistics and Planck](unit-4-statistical-mechanics-and-noise/weeks/2027-06-07-week-5.md) runs from June 7 to 13, 2027.
- [Week 6: Transport and thermionic emission](unit-4-statistical-mechanics-and-noise/weeks/2027-06-14-week-6.md) runs from June 14 to 20, 2027.
- [Noise week 1: The resistor as a black body](unit-4-statistical-mechanics-and-noise/weeks/2027-06-21-noise-week-1.md) runs from June 21 to 27, 2027.
- [Noise week 2: Fluctuation–dissipation](unit-4-statistical-mechanics-and-noise/weeks/2027-06-28-noise-week-2.md) runs from June 28 to July 4, 2027.
- [Noise week 3: Charge comes in lumps](unit-4-statistical-mechanics-and-noise/weeks/2027-07-05-noise-week-3.md) runs from July 5 to 11, 2027.
- [Noise week 4: Long memory, and Allan's fix](unit-4-statistical-mechanics-and-noise/weeks/2027-07-12-noise-week-4.md) runs from July 12 to 18, 2027.
- [Noise week 5: Your own IMU, and the retelling](unit-4-statistical-mechanics-and-noise/weeks/2027-07-19-noise-week-5.md) runs from July 19 to 25, 2027.

### [Unit 5: Quantum mechanics](unit-5-quantum-mechanics/README.md)

This unit runs from July 26 to September 26, 2027 and is read in Baggott and Griffiths, *Introduction to Quantum Mechanics*.

- [Week 1: Light quanta and the Bohr atom](unit-5-quantum-mechanics/weeks/2027-07-26-week-1.md) runs from July 26 to August 1, 2027.
- [Week 2: The wave function and uncertainty](unit-5-quantum-mechanics/weeks/2027-08-02-week-2.md) runs from August 2 to 8, 2027.
- [Week 3: The square well and the oscillator](unit-5-quantum-mechanics/weeks/2027-08-09-week-3.md) runs from August 9 to 15, 2027.
- [Week 4: Barriers and tunneling](unit-5-quantum-mechanics/weeks/2027-08-16-week-4.md) runs from August 16 to 22, 2027.
- [Week 5: Measurement and the formalism](unit-5-quantum-mechanics/weeks/2027-08-23-week-5.md) runs from August 23 to 29, 2027.
- [Week 6: Hydrogen and angular momentum](unit-5-quantum-mechanics/weeks/2027-08-30-week-6.md) runs from August 30 to September 5, 2027.
- [Week 7: Spin and identical particles](unit-5-quantum-mechanics/weeks/2027-09-06-week-7.md) runs from September 6 to 12, 2027.
- [Week 8: Solids and bands](unit-5-quantum-mechanics/weeks/2027-09-13-week-8.md) runs from September 13 to 19, 2027.
- [Week 9: WKB, tunneling and the diode](unit-5-quantum-mechanics/weeks/2027-09-20-week-9.md) runs from September 20 to 26, 2027.

### [Unit 6: Later topics](unit-6-later-topics/README.md)

This unit starts on September 27, 2027. It is planned only roughly, in its README, and its weeks will be written out when Unit 5 is nearly done.

## Books and editions

You own four books and have bought two more. All six are used, and nothing else is required until Unit 6.

- **Fermi, *Thermodynamics* (Dover)** is the book for Unit 1. It is cited by chapter and section title, since the Dover contents list is unnumbered. Chapters VI and VII (gaseous reactions and dilute solutions) are chemistry and are skipped, and chapter VIII's thermionic section returns in Unit 4.
- **Landau and Lifshitz, *Mechanics*, 3rd edition (1976)** is the book for Unit 2, and it arrives by December 14. Its § numbers are checked against the 3rd edition's own contents list. It's terse, so expect one or two § per session and expect to work every line.
- **Griffiths, *Introduction to Electrodynamics*, 3rd edition (1999)** is the book for Unit 3 and for the transmission lines of Unit 4. Its section numbers are checked against a 3rd-edition contents list. That list stops at sections, so the plan names subsections by topic. I found no 3rd-edition problem list, so no problem numbers are cited.
- **Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009)** is the book for Unit 4, and it arrives on Thursday, December 10. Its chapter 15 derives the Langevin equation, fluctuation–dissipation, Wiener–Khintchine and Nyquist's theorem in the language of the noise lecture. I couldn't check Reif's section numbers against a reliable source, so it's cited by chapter number and section title.
- **Griffiths, *Introduction to Quantum Mechanics*, 2nd edition (2005)** is the book for Unit 5. Its section numbers are checked against the 2nd edition's contents list. This edition keeps 5.4 (Quantum statistical mechanics), which the 3rd edition dropped.
- **Baggott, *The Quantum Story* (2011)** leads Unit 5. Each week opens with Baggott's chapter on the experiment, the puzzle and who was stuck on what, and the Griffiths derivation follows as the answer to that puzzle. It appears earlier too, for Planck in 1900 and Einstein in 1905. Its chapter numbers and titles are checked against a library catalogue record of the book's contents.

Two free readings come in Unit 4. They are Beenakker and Schönenberger, "Quantum Shot Noise," *Physics Today*, May 2003 (arXiv cond-mat/0605025), and Riley, *Handbook of Frequency Stability Analysis*, NIST Special Publication 1065 (2008), which is free from NIST.

## Optional tangent readings

These readings are optional. I'll offer one at an office hour only when you've finished that week's four sessions, and each week's page names the tangent it may offer.

- After Unit 3's week 8, the tangent is J. C. Maxwell, "A Dynamical Theory of the Electromagnetic Field," *Philosophical Transactions of the Royal Society* 155, 459 (1865).
- After Unit 3's week 14, the tangent is A. Einstein, "On the Electrodynamics of Moving Bodies," *Annalen der Physik* 17, 891 (1905).
- After Unit 4's noise week 1, the tangents are J. B. Johnson, "Thermal Agitation of Electricity in Conductors," *Physical Review* 32, 97 (1928), and H. Nyquist, "Thermal Agitation of Electric Charge in Conductors," *Physical Review* 32, 110 (1928), read as a pair, and Einstein's 1905 Brownian motion paper in *Annalen der Physik*.
- After noise week 2, the tangent is H. B. Callen and T. A. Welton, "Irreversibility and Generalized Noise," *Physical Review* 83, 34 (1951).
- After noise week 3, the tangents are W. Schottky's shot-noise paper, "Über spontane Stromschwankungen in verschiedenen Elektrizitätsleitern," *Annalen der Physik* (1918), which is in German, and S. O. Rice, "Mathematical Analysis of Random Noise," *Bell System Technical Journal* (1944 and 1945).
- After noise week 4, the tangents are A. L. McWhorter, "1/f Noise and Germanium Surface Properties," in *Semiconductor Surface Physics* (1957); P. Dutta and P. M. Horn, "Low-Frequency Fluctuations in Solids: 1/f Noise," *Reviews of Modern Physics* 53, 497 (1981); and D. W. Allan, "Statistics of Atomic Frequency Standards," *Proceedings of the IEEE* 54, 221 (1966).
- After Unit 5, the tangent is Baggott parts 3 to 7 (chapters 13 to 40), on the Bohr–Einstein debate, EPR, Bell's theorem, quantum fields and the standard model, read alongside Griffiths QM chapter 12, "Afterword."
