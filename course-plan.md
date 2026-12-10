# Physics and Electronics: Course Plan

This file is the index of the course: it holds what applies to the whole course and links to every part. The course is a sequence of numbered hours, so that anyone can follow it at their own pace, and no page of it is tied to a date. Each hour's page stands on its own, with the question its part answers, what to read and the exercises, or, for a review hour, the quiz, the open question and where the part shows up in electronics.

## Why this order

The course follows the core of a university physics degree (thermal physics, classical mechanics, two semesters of electromagnetism, statistical mechanics, then quantum mechanics), each subject building on the one before. It also runs roughly in historical order, from Carnot's steam engines in 1824 to the quantum theory of solids around 1930.

## The goal

The goal is fluency in physics deep enough that electronics feels intuitive, with the history alongside. Concretely, by the end of each unit you should be able to do three things without notes: derive its core results from a blank page; say who found each one, when, and what problem they were stuck on; and point to where it shows up on a circuit board or a datasheet.

The noise lecture is a sample of what owning a story looks like. It's the capstone of Unit 4, where you'll have every tool it needs.

At your level the hard part is the unknown unknowns, so the plan sets the questions. Every part opens with the question it answers, and a short history note on who answered it first.

## How the hours work

Each unit's hours are numbered from 1, and they come in parts. A part is four reading hours that answer one question, followed by a review hour that closes it. Unit 1 opens with a shorter part, Getting started, which has one reading hour and one review hour.

A reading hour is about an hour of reading with an exercise, usually a derivation. A review hour works like an office hour: fifteen minutes on your questions, twenty minutes on a quiz, fifteen minutes on an open question for discussion and ten minutes looking ahead to the next part. If you have a tutor, the review hour is when you meet. If you work alone, write your questions down, take the quiz closed-book and write a paragraph on the open question.

Some parts aren't split into single hours yet. Each of those has one page for its four reading hours, which gives the material in order and the key exercise, and the split is made at the previous unit's oral, so that it reflects what you found hard. All of Unit 3, Parts 1 to 6 of Unit 4, and all of Unit 5 are still given this way.

I propose the tangent readings, not you, and only at a review hour after you've finished that part's four reading hours. If you're behind, the discussion goes to catching up and no tangent is offered. If you fall well behind, we re-plan the unit rather than squeeze it.

Keep a single notebook of derivations. Most of the exercises are derivations, and that notebook is what you'll retell from at the end of each unit.

Every exercise in the plan is one of two kinds, and is labelled as such. A **problem** has a precise statement, well-defined objects and an answer you can check, and its parts are numbered when there are several. An **open question** is an idea to mull over, with no single answer expected; most of them are for the Sunday discussion. Nothing in between belongs here: if an exercise reads as a short question whose meaning or answer is unclear, flag it and it gets rewritten as one or the other.

## Classroom sections

Each review hour gets a classroom section afterwards, in the unit's `classroom/` folder, named exactly like the review hour's page. It is the story of what we worked out in the discussion, retold the way a professor revisits the textbook at the board, so that you can come back to it months later and follow it without the context of the hour. The raw record of the hour stays in `work/` and never appears on the site. When a later discussion changes the picture, I revise the earlier section rather than add a correction somewhere else.

Every section is written the same way:

1. **The question first.** It opens with the question the section answers, in a sentence or two.
2. **Short paragraphs.** Each paragraph makes one point in two to four sentences. There are no walls of text.
3. **Derivations a step at a time.** Each step of a derivation is its own display equation, and a sentence between steps says why the next step is taken. A step that is only algebra says so and is not dressed up.
4. **A figure where it helps.** A diagram of the cycle, the circuit or the field goes in when a picture carries the idea faster than words.
5. **A short close.** It ends with what was gained and where it leads, in a few sentences, often pointing at the electronics.

A section also says plainly where you got something right in your notes or answers, and where the discussion corrected it, without quoting the hour itself.

## How math is written

Math is written in LaTeX, between single dollar signs inline and double dollar signs for a display, so that it renders on the site and on GitHub alike. A display can be numbered by writing `@tag(name)` inside it, and cited as `[](eq:name)`; the numbering shows on the site only.

## The hours

Every unit has the same shape: a question for each part, a history note, an electronics capstone, a review hour closing each part, and an oral and written retelling at the end. Each line below links to the first page of a part.

### [Unit 1: Thermodynamics](unit-1-thermodynamics/README.md)

This unit takes 12 hours. It is read in Fermi.

- [Getting started](unit-1-thermodynamics/hours/hour-01-states-work-and-ideal-gases.md) takes Hours 1 and 2.
- [Part 1: The first and second laws](unit-1-thermodynamics/hours/hour-03-the-first-law.md) takes Hours 3 to 7.
- [Part 2: Entropy, the potentials and the battery](unit-1-thermodynamics/hours/hour-08-entropy-and-the-free-expansion.md) takes Hours 8 to 12.

### [Unit 2: Classical mechanics](unit-2-classical-mechanics/README.md)

This unit takes 30 hours. It is read in Landau and Lifshitz.

- [Part 1: Least action and conservation laws](unit-2-classical-mechanics/hours/hour-01-generalised-coordinates-and-least-action.md) takes Hours 1 to 5.
- [Part 2: Orbits and scattering](unit-2-classical-mechanics/hours/hour-06-motion-in-one-dimension.md) takes Hours 6 to 10.
- [Part 3: Oscillations, with and without friction](unit-2-classical-mechanics/hours/hour-11-free-and-forced-oscillations.md) takes Hours 11 to 15.
- [Part 4: Hamilton's equations](unit-2-classical-mechanics/hours/hour-16-parametric-resonance.md) takes Hours 16 to 20.
- [Part 5: Phase space, Hamilton–Jacobi and adiabatic invariants](unit-2-classical-mechanics/hours/hour-21-canonical-transformations.md) takes Hours 21 to 25.
- [Part 6: The capstone and the Legendre bridge](unit-2-classical-mechanics/hours/hour-26-the-lc-capstone.md) takes Hours 26 to 30.

### [Unit 3: Electromagnetism](unit-3-electromagnetism/README.md)

This unit takes 70 hours. It is read in Griffiths, *Introduction to Electrodynamics*.

- [Part 1: Charges and fields](unit-3-electromagnetism/hours/hour-01-to-04-charges-and-fields.md) takes Hours 1 to 5.
- [Part 2: Potential, energy and conductors](unit-3-electromagnetism/hours/hour-06-to-09-potential-energy-and-conductors.md) takes Hours 6 to 10.
- [Part 3: Boundary-value problems](unit-3-electromagnetism/hours/hour-11-to-14-boundary-value-problems.md) takes Hours 11 to 15.
- [Part 4: Dielectrics and the capacitor](unit-3-electromagnetism/hours/hour-16-to-19-dielectrics-and-the-capacitor.md) takes Hours 16 to 20.
- [Part 5: Currents and magnetic fields](unit-3-electromagnetism/hours/hour-21-to-24-currents-and-magnetic-fields.md) takes Hours 21 to 25.
- [Part 6: Magnetic materials and the inductor](unit-3-electromagnetism/hours/hour-26-to-29-magnetic-materials-and-the-inductor.md) takes Hours 26 to 30.
- [Part 7: Induction](unit-3-electromagnetism/hours/hour-31-to-34-induction.md) takes Hours 31 to 35.
- [Part 8: Maxwell's equations and energy flow](unit-3-electromagnetism/hours/hour-36-to-39-maxwells-equations-and-energy-flow.md) takes Hours 36 to 40.
- [Part 9: The lumped-circuit limit](unit-3-electromagnetism/hours/hour-41-to-44-the-lumped-circuit-limit.md) takes Hours 41 to 45.
- [Part 10: Electromagnetic waves](unit-3-electromagnetism/hours/hour-46-to-49-electromagnetic-waves.md) takes Hours 46 to 50.
- [Part 11: Guided waves and the transmission line](unit-3-electromagnetism/hours/hour-51-to-54-guided-waves-and-the-transmission-line.md) takes Hours 51 to 55.
- [Part 12: Transmission lines and retarded potentials](unit-3-electromagnetism/hours/hour-56-to-59-transmission-lines-and-retarded-potentials.md) takes Hours 56 to 60.
- [Part 13: Radiation and antennas](unit-3-electromagnetism/hours/hour-61-to-64-radiation-and-antennas.md) takes Hours 61 to 65.
- [Part 14: Relativity and the retelling](unit-3-electromagnetism/hours/hour-66-to-69-relativity-and-the-retelling.md) takes Hours 66 to 70.

### [Unit 4: Statistical mechanics and noise](unit-4-statistical-mechanics-and-noise/README.md)

This unit takes 55 hours. It is read in Reif.

- [Part 1: Counting microstates](unit-4-statistical-mechanics-and-noise/hours/hour-01-to-04-counting-microstates.md) takes Hours 1 to 5.
- [Part 2: Why the second law holds](unit-4-statistical-mechanics-and-noise/hours/hour-06-to-09-why-the-second-law-holds.md) takes Hours 6 to 10.
- [Part 3: The canonical distribution](unit-4-statistical-mechanics-and-noise/hours/hour-11-to-14-the-canonical-distribution.md) takes Hours 11 to 15.
- [Part 4: Equipartition and the noise on a capacitor](unit-4-statistical-mechanics-and-noise/hours/hour-16-to-19-equipartition-and-the-noise-on-a-capacitor.md) takes Hours 16 to 20.
- [Part 5: Quantum statistics and Planck](unit-4-statistical-mechanics-and-noise/hours/hour-21-to-24-quantum-statistics-and-planck.md) takes Hours 21 to 25.
- [Part 6: Transport and thermionic emission](unit-4-statistical-mechanics-and-noise/hours/hour-26-to-29-transport-and-thermionic-emission.md) takes Hours 26 to 30.
- [Part 7: The resistor as a black body](unit-4-statistical-mechanics-and-noise/hours/hour-31-nyquists-derivation.md) takes Hours 31 to 35.
- [Part 8: Fluctuation–dissipation](unit-4-statistical-mechanics-and-noise/hours/hour-36-a-page-of-conventions.md) takes Hours 36 to 40.
- [Part 9: Charge comes in lumps](unit-4-statistical-mechanics-and-noise/hours/hour-41-schottkys-formula.md) takes Hours 41 to 45.
- [Part 10: Long memory, and Allan's fix](unit-4-statistical-mechanics-and-noise/hours/hour-46-the-one-third-suppression.md) takes Hours 46 to 50.
- [Part 11: Your own IMU, and the retelling](unit-4-statistical-mechanics-and-noise/hours/hour-51-your-own-allan-deviation.md) takes Hours 51 to 55.

### [Unit 5: Quantum mechanics](unit-5-quantum-mechanics/README.md)

This unit takes 45 hours. It is read in Baggott and Griffiths, *Introduction to Quantum Mechanics*.

- [Part 1: Light quanta and the Bohr atom](unit-5-quantum-mechanics/hours/hour-01-to-04-light-quanta-and-the-bohr-atom.md) takes Hours 1 to 5.
- [Part 2: The wave function and uncertainty](unit-5-quantum-mechanics/hours/hour-06-to-09-the-wave-function-and-uncertainty.md) takes Hours 6 to 10.
- [Part 3: The square well and the oscillator](unit-5-quantum-mechanics/hours/hour-11-to-14-the-square-well-and-the-oscillator.md) takes Hours 11 to 15.
- [Part 4: Barriers and tunneling](unit-5-quantum-mechanics/hours/hour-16-to-19-barriers-and-tunneling.md) takes Hours 16 to 20.
- [Part 5: Measurement and the formalism](unit-5-quantum-mechanics/hours/hour-21-to-24-measurement-and-the-formalism.md) takes Hours 21 to 25.
- [Part 6: Hydrogen and angular momentum](unit-5-quantum-mechanics/hours/hour-26-to-29-hydrogen-and-angular-momentum.md) takes Hours 26 to 30.
- [Part 7: Spin and identical particles](unit-5-quantum-mechanics/hours/hour-31-to-34-spin-and-identical-particles.md) takes Hours 31 to 35.
- [Part 8: Solids and bands](unit-5-quantum-mechanics/hours/hour-36-to-39-solids-and-bands.md) takes Hours 36 to 40.
- [Part 9: WKB, tunneling and the diode](unit-5-quantum-mechanics/hours/hour-41-to-44-wkb-tunneling-and-the-diode.md) takes Hours 41 to 45.

### [Unit 6: Later topics](unit-6-later-topics/README.md)

This unit comes after Unit 5. It is planned only roughly, in its README, and its hours will be written out when Unit 5 is nearly done.

## Books and editions

You own four books and have bought two more. All six are used, and nothing else is required until Unit 6.

- **Fermi, *Thermodynamics* (Dover)** is the book for Unit 1. It is cited by chapter and section title, since the Dover contents list is unnumbered. Chapters VI and VII (gaseous reactions and dilute solutions) are chemistry and are skipped, and chapter VIII's thermionic section returns in Unit 4.
- **Landau and Lifshitz, *Mechanics*, 3rd edition (1976)** is the book for Unit 2. Its § numbers are checked against the 3rd edition's own contents list. It's terse, so expect one or two § in an hour and expect to work every line.
- **Griffiths, *Introduction to Electrodynamics*, 3rd edition (1999)** is the book for Unit 3 and for the transmission lines of Unit 4. Its section numbers are checked against a 3rd-edition contents list. That list stops at sections, so the plan names subsections by topic. I found no 3rd-edition problem list, so no problem numbers are cited.
- **Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009)** is the book for Unit 4. Its chapter 15 derives the Langevin equation, fluctuation–dissipation, Wiener–Khintchine and Nyquist's theorem in the language of the noise lecture. I couldn't check Reif's section numbers against a reliable source, so it's cited by chapter number and section title.
- **Griffiths, *Introduction to Quantum Mechanics*, 2nd edition (2005)** is the book for Unit 5. Its section numbers are checked against the 2nd edition's contents list. This edition keeps 5.4 (Quantum statistical mechanics), which the 3rd edition dropped.
- **Baggott, *The Quantum Story* (2011)** leads Unit 5. Each part opens with Baggott's chapter on the experiment, the puzzle and who was stuck on what, and the Griffiths derivation follows as the answer to that puzzle. It appears earlier too, for Planck in 1900 and Einstein in 1905. Its chapter numbers and titles are checked against a library catalogue record of the book's contents.

Two free readings come in Unit 4. They are Beenakker and Schönenberger, "Quantum Shot Noise," *Physics Today*, May 2003 (arXiv cond-mat/0605025), and Riley, *Handbook of Frequency Stability Analysis*, NIST Special Publication 1065 (2008), which is free from NIST.

## Optional tangent readings

These readings are optional. I'll offer one at a review hour only when you've finished that part's four reading hours, and each review hour's page names the tangent it may offer.

- At Unit 3's [Hour 40](unit-3-electromagnetism/hours/hour-40-review-of-part-8.md), the review of Part 8, the tangent is J. C. Maxwell, "A Dynamical Theory of the Electromagnetic Field," *Philosophical Transactions of the Royal Society* 155, 459 (1865).
- At Unit 3's [Hour 70](unit-3-electromagnetism/hours/hour-70-review-of-part-14.md), the review of Part 14, the tangent is A. Einstein, "On the Electrodynamics of Moving Bodies," *Annalen der Physik* 17, 891 (1905).
- At Unit 4's [Hour 35](unit-4-statistical-mechanics-and-noise/hours/hour-35-review-of-part-7.md), the review of Part 7, the tangents are J. B. Johnson, "Thermal Agitation of Electricity in Conductors," *Physical Review* 32, 97 (1928), and H. Nyquist, "Thermal Agitation of Electric Charge in Conductors," *Physical Review* 32, 110 (1928), read as a pair, and Einstein's 1905 Brownian motion paper in *Annalen der Physik*.
- At Unit 4's [Hour 40](unit-4-statistical-mechanics-and-noise/hours/hour-40-review-of-part-8.md), the review of Part 8, the tangent is H. B. Callen and T. A. Welton, "Irreversibility and Generalized Noise," *Physical Review* 83, 34 (1951).
- At Unit 4's [Hour 45](unit-4-statistical-mechanics-and-noise/hours/hour-45-review-of-part-9.md), the review of Part 9, the tangents are W. Schottky's shot-noise paper, "Über spontane Stromschwankungen in verschiedenen Elektrizitätsleitern," *Annalen der Physik* (1918), which is in German, and S. O. Rice, "Mathematical Analysis of Random Noise," *Bell System Technical Journal* (1944 and 1945).
- At Unit 4's [Hour 50](unit-4-statistical-mechanics-and-noise/hours/hour-50-review-of-part-10.md), the review of Part 10, the tangents are A. L. McWhorter, "1/f Noise and Germanium Surface Properties," in *Semiconductor Surface Physics* (1957); P. Dutta and P. M. Horn, "Low-Frequency Fluctuations in Solids: 1/f Noise," *Reviews of Modern Physics* 53, 497 (1981); and D. W. Allan, "Statistics of Atomic Frequency Standards," *Proceedings of the IEEE* 54, 221 (1966).
- After Unit 5, at its [Hour 45](unit-5-quantum-mechanics/hours/hour-45-review-of-part-9.md), the tangent is Baggott parts 3 to 7 (chapters 13 to 40), on the Bohr–Einstein debate, EPR, Bell's theorem, quantum fields and the standard model, read alongside Griffiths QM chapter 12, "Afterword."
