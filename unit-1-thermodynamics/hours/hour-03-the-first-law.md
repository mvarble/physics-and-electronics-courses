# Unit 1, Hour 3: The first law

This is Hour 3 of Unit 1, Thermodynamics, and the first of the four reading hours of Part 1, The first and second laws, which takes Hours 3 to 6 and closes with a review in Hour 7. The unit is read in Fermi's *Thermodynamics* (Dover), which is cited by chapter and section title because the Dover contents list is unnumbered.

The previous hour is [Hour 2: Review of Getting started](hour-02-review-of-getting-started.md), and the next is [Hour 4: The second law and the Carnot cycle](hour-04-the-second-law-and-the-carnot-cycle.md).

## The question

Why can't heat be turned into work for free, and why does that force a resistor to make noise?

## The history

Carnot wrote his *Reflections on the Motive Power of Fire* in 1824, when French engineers were worried about Britain's lead in steam engines, and he still believed that heat was a fluid called caloric. Kelvin's absolute temperature (1848) and Clausius's reconciliation of Carnot with Joule's conservation of energy (1850) turned Carnot's argument into the second law.

## The reading

Read all of Fermi's chapter II, "The first law."

**Problem 1 (where the capacitor's energy goes).** A capacitor $C$, charged to $V_0$, discharges through a resistor $R$. Both sit in a heat bath at temperature $T$, so they stay at $T$ throughout.

1. Solve for the charge $q(t)$ and the current $I(t)$, and show that the energy dissipated in the resistor, $\int_0^\infty I^2 R \, \mathrm{d}t$, equals $\tfrac12 CV_0^2$ for every value of $R$.
2. Take the system to be the capacitor and the resistor together. Write Fermi's first law $\Delta U + L = Q$ for the discharge, say what $L$ and $\Delta U$ are, and conclude that the bath receives heat $\tfrac12 CV_0^2$. Explain in one sentence why the answer to part 1 had to be independent of $R$.

**Problem 2 (the adiabat).** For $n$ moles of an ideal gas with constant molar heat capacity $c_V$ and $\gamma = c_p/c_V$, use the first law and $pV = nRT$ to show that a reversible adiabatic change obeys $pV^\gamma = \text{constant}$. This follows Fermi's chapter II section "Adiabatic transformations of a gas."

## Where your work goes

Your notes for this hour go in [`work/unit-1-thermodynamics/notes/`](../../work/unit-1-thermodynamics/notes/), in a file named by the hour and topic, such as `hour-03-the-first-law.md`, and your write-up of its exercises goes in `work/unit-1-thermodynamics/answers/hour-03.md`. Neither file appears on the site.
