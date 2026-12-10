# Unit 5, Hours 21–24: Measurement and the formalism

These are Hours 21 to 24 of Unit 5, Quantum mechanics, the four reading hours of Part 5, Measurement and the formalism. The review hour that closes the part is [Hour 25: Review of Part 5, Measurement and the formalism](hour-25-review-of-part-5.md). Baggott, *The Quantum Story* (2011), leads the unit: each part opens with his chapter on the experiment, the puzzle and who was stuck on what, and then Griffiths, *Introduction to Quantum Mechanics*, 2nd edition (2005), gives the derivation that answers it. Griffiths is cited by section number, checked against the 2nd edition's contents list, and Baggott's chapter numbers and titles were checked against a library catalogue record.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 4's oral, so that the split reflects what you found hard.

The previous hour is [Hour 20: Review of Part 4, Barriers and tunneling](hour-20-review-of-part-4.md), and the next is [Hour 25: Review of Part 5, Measurement and the formalism](hour-25-review-of-part-5.md).

## The question

What is a measurement, mathematically, and what is left over for interpretation?

## The history

Baggott's chapters below carry this part's history: the experiment, the puzzle, and who was stuck on what.

## The reading for these hours

In order, the four hours cover the following.

1. Read Baggott chapter 11, "The 'Kopenhagener geist'" (Copenhagen, 1927).
2. Read Baggott chapter 12, "There is no quantum world" (Lake Como, 1927).
3. Read Griffiths 3.1 and 3.2, on Hilbert space and observables.
4. Read Griffiths 3.3, "Eigenfunctions of a Hermitian operator."
5. Read Griffiths 3.4, "Generalized statistical interpretation."
6. Read Griffiths 3.5 and 3.6, on the uncertainty principle and Dirac notation.

**Key problem 1 (the uncertainty principle).** For Hermitian operators $A$ and $B$ and a normalized state $\psi$, apply the Cauchy–Schwarz inequality to the vectors $(A - \langle A \rangle)\psi$ and $(B - \langle B \rangle)\psi$, as in Griffiths 3.5, and show that $\sigma_A \sigma_B \ge |\langle [A, B] \rangle|/2$. Specialize to $x$ and $p$.

**Key problem 2 (the time–energy version).** For an observable $Q$ with no explicit time dependence, show that $\mathrm{d}\langle Q \rangle/\mathrm{d}t = (i/\hbar)\langle [H, Q] \rangle$. Define $\Delta t = \sigma_Q / |\mathrm{d}\langle Q \rangle/\mathrm{d}t|$, the time for $\langle Q \rangle$ to change by one standard deviation, and show that $\sigma_H \Delta t \ge \hbar/2$. Note that $\Delta t$ depends on the choice of $Q$ and that time is a parameter, not an operator, so this bounds how fast expectation values can change rather than the spread of a joint measurement.

## Where your work goes

Your notes for each hour go in [`work/unit-5-quantum-mechanics/notes/`](../../work/unit-5-quantum-mechanics/notes/), in files named by the hour and topic, such as `hour-21-measurement-and-the-formalism.md`, and your write-up of each hour's exercises goes in `work/unit-5-quantum-mechanics/answers/`, in a file named by the hour, such as `hour-21.md`. None of these files appear on the site.
