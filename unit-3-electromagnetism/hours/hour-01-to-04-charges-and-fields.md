# Unit 3, Hours 1–4: Charges and fields

These are Hours 1 to 4 of Unit 3, Electromagnetism, the four reading hours of Part 1, Charges and fields. The review hour that closes the part is [Hour 5: Review of Part 1, Charges and fields](hour-05-review-of-part-1.md). The unit is read in Griffiths, *Introduction to Electrodynamics*, 3rd edition (1999), cited below by its section numbers. Those numbers were checked against a 3rd-edition contents list, which stops at sections, so subsections are named by topic. No problem numbers are cited, because no 3rd-edition problem list was found. The pace is about one section an hour, which is brisk for Griffiths, so expect some hours to run long.

These four hours haven't been split into single hours yet. The plan gives the part's material in order, and it will be split at Unit 2's oral, so that the split reflects what you found hard.

The previous hour is the end of Unit 2, [Hour 30: Review of Part 6, The capstone and the Legendre bridge](../../unit-2-classical-mechanics/hours/hour-30-review-of-part-6.md), and the next is [Hour 5: Review of Part 1, Charges and fields](hour-05-review-of-part-1.md).

## The question

How does a field let charges act at a distance?

## The history

Coulomb's torsion balance (1785) gave the inverse-square law, and Faraday's field lines in the 1830s and 1840s gave the picture.

## The reading for these hours

In order, the four hours cover the following.

1. Read Griffiths 1.5 and 1.6, on the delta function and the theory of vector fields, and skim the rest of chapter 1.
2. Read 2.1, "The electrostatic field."
3. Read 2.2, "Divergence and curl of electrostatic fields."

**Key problem (Gauss's law from Coulomb's law).** Griffiths 1.5 says $\nabla \cdot (\hat{\mathbf{r}}/r^2) = 4\pi\delta^3(\mathbf{r})$. Make this precise as a statement about distributions: show that for every smooth, compactly supported test function $\varphi$ on $\mathbb{R}^3$, $\int (\hat{\mathbf{r}}/r^2) \cdot \nabla\varphi \, \mathrm{d}^3 r = -4\pi\varphi(0)$. Excise a small ball around the origin and use the divergence theorem. Then superpose Coulomb fields over a continuous charge density $\rho$ to show $\nabla \cdot \mathbf{E} = \rho/\varepsilon_0$, and integrate over a region to get the integral form of Gauss's law.

## Where your work goes

Your notes for each hour go in [`work/unit-3-electromagnetism/notes/`](../../work/unit-3-electromagnetism/notes/), in files named by the hour and topic, such as `hour-01-charges-and-fields.md`, and your write-up of each hour's exercises goes in `work/unit-3-electromagnetism/answers/`, in a file named by the hour, such as `hour-01.md`. None of these files appear on the site.
