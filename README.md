# Physics and electronics courses

This repository holds a self-study course I'm running with Claude: physics, with a steady eye on where it shows up in electronics.

## Why

I've always been curious about physics, and especially about how randomness and stochastic processes emerge from its theories. My work and hobbies keep putting me in front of electronics whose behavior depends on that physics at a deeper level than I currently understand it. Noise is the obvious example: thermal, shot and flicker noise all show up on the datasheets I read, and each one is a different stochastic process with a different physical cause.

I own good textbooks, but reading a textbook alone is slow and depends entirely on self-discipline. A course plan, a regular rhythm and a conversation with an LLM let me get back some of the pace and structure I had at university. This repository is where that course lives: the plan, the source material, the classroom sections, my notes and the office-hour record.

The goal is to know physics well enough that electronics feels intuitive, with the history alongside. The noise lecture is the model of what that means: to *own* a story like it, I should be able to retell its history, redo its mathematics, and point to where the physics appears on a circuit board or a datasheet, all without notes. It's the capstone of Unit 4, by which point I'll have every tool it needs. I already know probability and stochastic processes well, so the course spends its time on the physics and on the mathematics physicists use.

## How the course works

The course follows the core of a university physics degree, using the books I own: thermodynamics, classical mechanics, electromagnetism, statistical mechanics, then quantum mechanics. That order also runs roughly with the history, from Carnot in 1824 to the quantum theory of solids around 1930. Every part opens with the question it answers and a short history note, and every unit has an electronics capstone and ends with a written and oral retelling to Claude.

The course is a sequence of numbered hours, so that anyone can follow it at their own pace. Each unit's hours are numbered from 1, and they come in parts:

- **Reading hours:** each part has four, about an hour each. Each has a reading assignment and an exercise, usually a derivation.
- **Review hours:** each part closes with one, which works like an office hour: 15 minutes on questions, a 20-minute quiz, 15 minutes of discussion on an open question, and 10 minutes looking ahead to the next part. I take mine with Claude. Working alone, write your questions down, take the quiz closed-book and write a paragraph on the open question.

When I do each hour is kept in my own calendar, not here.

### Units

1. **Thermodynamics** (Fermi), 12 hours. Capstone: Nyquist's argument that resistor noise can't depend on the material, and a battery's voltage as a free-energy difference.
2. **Classical mechanics** (Landau and Lifshitz), 30 hours. Capstone: the LC circuit as a Hamiltonian system, resonance and $Q$, and the Legendre bridge to large deviations.
3. **Electromagnetism** (Griffiths ED), 70 hours. Capstones: capacitors and inductors from their fields, lumped circuits as a limit of Maxwell's equations, impedance, transmission lines and $50\,\Omega$, antennas.
4. **Statistical mechanics and noise** (Reif), 55 hours. Capstone: the noise lecture, from $4kTR$ to the Allan variance of my own IMU.
5. **Quantum mechanics** (Baggott and Griffiths QM), 45 hours. Capstone: tunneling, band structure and the diode.
6. **Later topics**, after Unit 5: semiconductors and the transistor, then optionally two-level systems and atomic clocks, and entropy and the cost of computing.

Every hour has its own page in its unit's `hours/` folder. Some parts in Units 3 to 5 aren't split into single hours yet: each of those has one page for its four reading hours and one for its review hour, and the split is made at the previous unit's oral. [`course-plan.md`](course-plan.md) is the index that links every part, along with the book editions and the optional tangent readings.

## Books

The books I own:

- Fermi, *Thermodynamics* (Dover), for Unit 1
- Griffiths, *Introduction to Electrodynamics*, 3rd edition, for Unit 3
- Griffiths, *Introduction to Quantum Mechanics*, 2nd edition, for Unit 5
- Baggott, *The Quantum Story*, which leads Unit 5: each part opens with its chapter on the experiment and the puzzle, and Griffiths follows with the derivation that answers it. A few chapters also appear earlier.

Bought for the course:

- Landau and Lifshitz, *Mechanics* (Course of Theoretical Physics, volume 1), 3rd edition, for Unit 2.
- Reif, *Fundamentals of Statistical and Thermal Physics*, for Unit 4.

Two free readings in Unit 4 come from outside the books: Beenakker and Schönenberger, "Quantum Shot Noise" (Physics Today, 2003), and Riley, *Handbook of Frequency Stability Analysis* (NIST SP 1065). Unit 6 will need one more book, on semiconductor devices.

## The website

The course reads best as a website, where the math is typeset with KaTeX. The site is built from the Markdown files in this repository, which stay the source of truth: every page on the site is one of these files, and its address mirrors the file's path. The site lives in `site/` and is built with SvelteKit and the `mesearch` packages.

To read it on my own computer, I run these from `site/`:

```sh
pnpm install
pnpm dev        # a live preview at http://localhost:5173, which updates as files change
pnpm build      # the finished site, written to site/build
pnpm preview    # serves the finished site locally
```

The site is published at [mvarble.github.io/physics-and-electronics-courses](https://mvarble.github.io/physics-and-electronics-courses/). GitHub builds and deploys it on every push to `main`.

Math in the course files is written in LaTeX between dollar signs, `$...$` inline and `$$...$$` for a display, so it renders both on the site and on GitHub. A display can be numbered with `@tag(name)` inside it and cited elsewhere as `[](eq:name)`; those two work on the site only. A page can define its own KaTeX macros in a `katex_macros` frontmatter field, on top of the shared ones such as `\rmd` and `\bbR`.

## Layout

```
README.md                                 this file, and the site's home page
course-plan.md                            the index of parts, editions and tangents
LICENSE
unit-1-thermodynamics/
unit-2-classical-mechanics/
unit-3-electromagnetism/
unit-4-statistical-mechanics-and-noise/
  noise-lecture.md                        the lecture this unit builds up to
unit-5-quantum-mechanics/
unit-6-later-topics/
work/                                     my notes, answers and the office-hour records (not on the site)
site/                                     the website's code
```

Every unit folder has the same shape, and all of it appears on the site:

```
unit-N-<subject>/
  README.md        the unit's books, capstone, what counts as owning it, and its hours
  hours/           one page per hour, named by its number: question, reading and exercise, or review
  classroom/       the unit's classroom sections, one per review hour, named like that hour's page
```

My working files sit apart from the course, in `work/`, with one folder per unit:

```
work/unit-N-<subject>/
  notes/           my notes from each reading hour
  answers/         my write-ups of each reading hour's exercises
  office-hours/    one file per review hour I take with Claude: quiz, my answers, the raw record
```

Course files are named by hour; my records keep their dates:

- **Hours:** `hour-03-the-first-law.md` for a reading hour, `hour-07-review-of-part-1.md` for a review hour, and `hour-01-to-04-...md` for a part not yet split into single hours.
- **Notes:** one file per reading hour, named by hour and topic, such as `work/unit-1-thermodynamics/notes/hour-03-the-first-law.md`. Typed Markdown or scans of my paper notebook both belong here. The unit's written retelling goes in `work/unit-N-<subject>/retelling.md`.
- **Answers:** one file per reading hour, named by its number, such as `work/unit-1-thermodynamics/answers/hour-03.md`.
- **Office hours:** one file per review hour I take with Claude, named by the date of the meeting. Claude adds the quiz at the start of the hour; I add my answers; Claude adds a short record afterwards.
- **Classroom sections:** one per review hour, named exactly like that hour's page, such as `unit-1-thermodynamics/classroom/hour-07-review-of-part-1.md`. The site links each review hour to its section and back.

## Classroom sections

The office-hour records are raw and full of missing context, so they stay in `work/`, off the site. What we work out in each discussion goes instead into that part's classroom section, which revisits the part's material the way a professor revisits the textbook in lecture. Claude writes it after the review hour and revises it when a later discussion changes the picture. The way these sections are written is set out in [`course-plan.md`](course-plan.md#classroom-sections).

## How files move between me and Claude

Everything goes on `main`; there are no branches or pull requests. The loop for each part is:

1. I read each hour's page on the site and do the reading, taking notes as I go.
2. I work the hour's exercises, which are on the same page.
3. I push my notes and answers into the unit's folder in `work/`, ideally before the review hour so Claude can read them first.
4. Claude reads them, and we discuss them at the review hour. Claude commits the quiz and the raw record of the hour into `work/`.
5. Claude writes the part's classroom section from what we worked out, and commits it, with any change to the plan.

When the plan changes, Claude commits the change here and links the committed version in our chat. Pull before starting an hour, since either side may have pushed.

## Staying on target

Claude, not me, proposes tangent readings, and only at a review hour after I've finished that part's four reading hours. If I'm behind, the discussion time goes to catching up and no tangent is offered. If I fall well behind, we re-plan the unit rather than squeeze it. Staying on target matters more to me than any one interesting digression.
