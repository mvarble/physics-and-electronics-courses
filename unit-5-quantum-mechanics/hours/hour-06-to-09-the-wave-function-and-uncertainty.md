# Unit 5, Hours 6–9: The wave function and uncertainty

These are Hours 6 to 9 of Unit 5, Quantum mechanics, the four reading hours of Part 2, The wave function and uncertainty. The review hour that closes the part is [Hour 10: Review of Part 2, The wave function and uncertainty](hour-10-review-of-part-2.md). Baggott, *The Quantum Story* (2011), leads the unit: each part opens with his chapter on the experiment, the puzzle and who was stuck on what, and then Griffiths, *Introduction to Quantum Mechanics*, 2nd edition (2005), gives the derivation that answers it. Griffiths is cited by section number, checked against the 2nd edition's contents list, and Baggott's chapter numbers and titles were checked against a library catalogue record.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 4's oral, so that the split reflects what you found hard.

The previous hour is [Hour 5: Review of Part 1, Light quanta and the Bohr atom](hour-05-review-of-part-1.md), and the next is [Hour 10: Review of Part 2, The wave function and uncertainty](hour-10-review-of-part-2.md).

## The question

What is the wave function a wave of, and why can't position and momentum both be sharp?

## The history

Baggott's chapters below carry this part's history: the experiment, the puzzle, and who was stuck on what.

## The reading for these hours

In order, the four hours cover the following.

1. Read Baggott chapter 8, "Ghost field" (Oxford, 1926).
2. Read Baggott chapter 10, "The uncertainty principle" (Copenhagen, 1927).
3. Read Griffiths 1.2 to 1.6, which cover the statistical interpretation, probability, normalization, momentum and the uncertainty principle.
4. Read Griffiths 2.1, "Stationary states."

**Key problem (conservation of probability).** Let $\Psi$ solve the one-dimensional Schrödinger equation $i\hbar \, \partial\Psi/\partial t = -(\hbar^2/2m) \, \partial^2\Psi/\partial x^2 + V(x)\Psi$ with real $V$, and assume $\Psi$ and $\partial\Psi/\partial x$ vanish as $|x| \to \infty$.

1. Show that $\partial|\Psi|^2/\partial t + \partial J/\partial x = 0$, with $J = (\hbar/2mi)(\Psi^* \, \partial\Psi/\partial x - \Psi \, \partial\Psi^*/\partial x)$.
2. Conclude that $\int |\Psi|^2 \, \mathrm{d}x$ is constant in time, as in Griffiths 1.4.
3. Show that a complex potential $V = V_0 - i\Gamma$ with $\Gamma > 0$ makes $\int |\Psi|^2 \, \mathrm{d}x$ decay as $e^{-2\Gamma t/\hbar}$. This is how an absorbing or decaying state is modelled.

## Where your work goes

Your notes for each hour go in [`work/unit-5-quantum-mechanics/notes/`](../../work/unit-5-quantum-mechanics/notes/), in files named by the hour and topic, such as `hour-06-the-wave-function-and-uncertainty.md`, and your write-up of each hour's exercises goes in `work/unit-5-quantum-mechanics/answers/`, in a file named by the hour, such as `hour-06.md`. None of these files appear on the site.
