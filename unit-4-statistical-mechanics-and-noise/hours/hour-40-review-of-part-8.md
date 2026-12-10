# Unit 4, Hour 40: Review of Part 8, Fluctuation–dissipation

This is Hour 40 of Unit 4, Statistical mechanics and noise. It is the review hour that closes Part 8, Fluctuation–dissipation, and it comes after Hours 36 to 39.

The previous hour is [Hour 39: Only dissipation makes noise](hour-39-only-dissipation-makes-noise.md), and the next is [Hour 41: Schottky's formula](hour-41-schottkys-formula.md).

## The question

Why does only dissipation make noise, and what is an RC circuit as a random process?

## How the hour runs

This hour is an office hour. If you have a tutor, it is the hour you meet them. If you work alone, write your questions down first, take the quiz closed-book, and write a paragraph on the open question.

The hour runs fifteen minutes on your questions, twenty minutes on a quiz, fifteen minutes on discussion and ten minutes previewing the next part.

The quiz covers the RC circuit as an Ornstein–Uhlenbeck process, the $\operatorname{Re} Z$ form of the noise and why only dissipation hums, and correlated double sampling.

**Open questions for the discussion.** Electrons in a resistor collide about every $10^{-14}$ s, so the noise current is not literally white. On what timescales is white noise a fair idealization, and what goes wrong above about 10 THz? Why should the noise be Gaussian, when each collision is a discrete event? And why does the choice between the Itô and Stratonovich integrals make no difference for the RC circuit, while it would for a circuit whose noise depended on its own voltage?

If you've finished the part's four reading hours, this review hour may offer H. B. Callen and T. A. Welton, "Irreversibility and Generalized Noise," *Physical Review* 83, 34 (1951), as an optional tangent.

## Where this shows up in electronics

This part explains $kT/C$ noise on a sampling capacitor and why it doesn't depend on $R$, the trick of correlated double sampling that removes it, and the rule $S_V = 4kT \cdot \operatorname{Re} Z$, which says that only the dissipative part of a circuit makes noise.

## Where your work goes

The quiz, your answers and the record of the discussion go in [`work/unit-4-statistical-mechanics-and-noise/office-hours/`](../../work/unit-4-statistical-mechanics-and-noise/office-hours/), in a file named by the date of the meeting. None of these files appear on the site. After the hour, Claude writes what we worked out into this hour's classroom section, `unit-4-statistical-mechanics-and-noise/classroom/hour-40-review-of-part-8.md`, and the site shows it beside this page.
