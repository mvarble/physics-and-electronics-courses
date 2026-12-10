# Unit 1, Hour 10: The reversible electric cell

This is Hour 10 of Unit 1, Thermodynamics, and the third of the four reading hours of Part 2, Entropy, the potentials and the battery, which takes Hours 8 to 11 and closes with a review in Hour 12. The unit is read in Fermi's *Thermodynamics* (Dover), which is cited by chapter and section title because the Dover contents list is unnumbered.

The previous hour is [Hour 9: The free energy as a Legendre transform](hour-09-the-free-energy-as-a-legendre-transform.md), and the next is [Hour 11: The written retelling](hour-11-the-written-retelling.md).

## The question

Which energy function is the right one when temperature, not entropy, is held fixed, and where does a battery's voltage come from?

## The reading

Skim the section of Fermi's chapter V on the phase rule, and read its section on the thermodynamics of the reversible electric cell.

**Problem (the cell's EMF from thermodynamics).** A reversible cell at temperature $T$ runs a reaction that moves charge $z\mathfrak{F}$ through the external circuit per mole of reaction, where $\mathfrak{F}$ is Faraday's constant. Fermi neglects the change in volume, so $F$ and $G$ coincide here. Let $\Delta U$ and $\Delta F$ be the changes per mole of reaction.

1. Using [Hour 9](hour-09-the-free-energy-as-a-legendre-transform.md)'s maximum-work result, show that the EMF is $\mathcal{E} = -\Delta F/(z\mathfrak{F})$.
2. Using $\partial F/\partial T = -S$, derive the Gibbs–Helmholtz relation $\mathcal{E} = -\Delta U/(z\mathfrak{F}) + T \, \mathrm{d}\mathcal{E}/\mathrm{d}T$.
3. Show that the heat the cell absorbs from its surroundings per unit charge, when it discharges reversibly, is $T \, \mathrm{d}\mathcal{E}/\mathrm{d}T$. Conclude that the cell cools as it discharges slowly if $\mathrm{d}\mathcal{E}/\mathrm{d}T > 0$, and warms if $\mathrm{d}\mathcal{E}/\mathrm{d}T < 0$.

## Where your work goes

Your notes for this hour go in [`work/unit-1-thermodynamics/notes/`](../../work/unit-1-thermodynamics/notes/), in a file named by the hour and topic, such as `hour-10-the-reversible-electric-cell.md`, and your write-up of its exercises goes in `work/unit-1-thermodynamics/answers/hour-10.md`. Neither file appears on the site.
