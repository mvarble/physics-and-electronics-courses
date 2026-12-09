# Physics and electronics courses

This repository holds a self-study course I'm running with Claude: physics, with a steady eye on where it shows up in electronics.

## Why

I've always been curious about physics, and especially about how randomness and stochastic processes emerge from its theories. My work and hobbies keep putting me in front of electronics whose behavior depends on that physics at a deeper level than I currently understand it. Noise is the obvious example: thermal, shot and flicker noise all show up on the datasheets I read, and each one is a different stochastic process with a different physical cause.

I own good textbooks, but reading a textbook alone is slow and depends entirely on self-discipline. A course plan, a fixed schedule and a regular conversation with an LLM let me get back some of the pace and structure I had at university. This repository is where that course lives: the plan, the source material, the classroom sections, my notes and the office-hour record.

The goal is to know physics well enough that electronics feels intuitive, with the history alongside. The noise lecture is the model of what that means: to *own* a story like it, I should be able to retell its history, redo its mathematics, and point to where the physics appears on a circuit board or a datasheet, all without notes. It's the capstone of Unit 4, by which point I'll have every tool it needs. I already know probability and stochastic processes well, so the course spends its time on the physics and on the mathematics physicists use.

## How the course works

The course follows the core of a university physics degree, using the books I own: thermodynamics, classical mechanics, electromagnetism, statistical mechanics, then quantum mechanics. That order also runs roughly with the history, from Carnot in 1824 to the quantum theory of solids around 1930. Every week opens with the question it answers and a short history note, and every unit has an electronics capstone, a review office hour, and ends with a written and oral retelling to Claude.

Every week has the same rhythm (times are Pacific):

- **Reading sessions:** Monday to Thursday at 8 PM, one hour each. Each session has a reading assignment and an exercise, usually a derivation.
- **Office hour:** Sunday at 9 AM, one hour with Claude: 15 minutes on my questions, a 20-minute quiz, 15 minutes of discussion, and 10 minutes previewing the next week.
- **Missed sessions:** make them up on Friday or Saturday. If that isn't possible, the whole schedule slides a week rather than doubling up, and the plan is re-dated.

### Schedule

1. **Thermodynamics** (Fermi): Thu Dec 3 to Sun Dec 20, 2026. Capstone: Nyquist's argument that resistor noise can't depend on the material, and a battery's voltage as a free-energy difference.
2. **Classical mechanics** (Landau and Lifshitz): Mon Dec 21, 2026 to Sun Jan 31, 2027. Capstone: the LC circuit as a Hamiltonian system, resonance and $Q$, and the Legendre bridge to large deviations.
3. **Electromagnetism** (Griffiths ED): Mon Feb 1 to Sun May 9, 2027. Capstones: capacitors and inductors from their fields, lumped circuits as a limit of Maxwell's equations, impedance, transmission lines and $50\,\Omega$, antennas.
4. **Statistical mechanics and noise** (Reif): Mon May 10 to Sun Jul 25, 2027. Capstone: the noise lecture, from $4kTR$ to the Allan variance of my own IMU.
5. **Quantum mechanics** (Baggott and Griffiths QM): Mon Jul 26 to Sun Sep 26, 2027. Capstone: tunneling, band structure and the diode.
6. **Later topics:** from Mon Sep 27, 2027: semiconductors and the transistor, then optionally two-level systems and atomic clocks, and entropy and the cost of computing.

These dates assume nothing slips; a missed week that isn't made up moves everything after it.

Each week has its own page in its unit's `weeks/` folder, with the week's question, its history, every reading session and the Sunday office hour. [`course-plan.md`](course-plan.md) is the index that links every week, along with the book editions and the optional tangent readings.

## Books

The books I own:

- Fermi, *Thermodynamics* (Dover), for Unit 1
- Griffiths, *Introduction to Electrodynamics*, 3rd edition, for Unit 3
- Griffiths, *Introduction to Quantum Mechanics*, 2nd edition, for Unit 5
- Baggott, *The Quantum Story*, which leads Unit 5: each week opens with its chapter on the experiment and the puzzle, and Griffiths follows with the derivation that answers it. A few chapters also appear earlier.

Bought for the course:

- Landau and Lifshitz, *Mechanics* (Course of Theoretical Physics, volume 1), 3rd edition, arriving by Dec 14, 2026, for Unit 2 from Dec 21.
- Reif, *Fundamentals of Statistical and Thermal Physics*, arriving Thu Dec 10, 2026, for Unit 4 from May 10, 2027.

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
course-plan.md                            the index of weekly pages, editions and tangents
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
  README.md        the unit's dates, books, capstone, what counts as owning it, and its weeks
  weeks/           one page per week, named by its start date: question, history, sessions, office hour
  classroom/       the unit's classroom sections, one per week, named like the week they follow
```

My working files sit apart from the course, in `work/`, with one folder per unit:

```
work/unit-N-<subject>/
  notes/           my notes from each session, and the unit's written retelling
  answers/         my write-ups of each session's exercises
  office-hours/    one file per Sunday office hour: quiz, my answers, the raw record
```

File names sort by date:

- **Notes:** one file per session, named by date and topic, such as `work/unit-1-thermodynamics/notes/2026-12-03-work-and-state.md`. Typed Markdown or scans of my paper notebook both belong here. The unit's written retelling goes in `work/unit-N-<subject>/retelling.md`.
- **Answers:** one file per session, named by its date, such as `work/unit-1-thermodynamics/answers/2026-12-07.md`.
- **Office hours:** one file per office hour, named by date, such as `work/unit-1-thermodynamics/office-hours/2026-12-06.md`. Claude adds the quiz at the start of the hour; I add my answers; Claude adds a short record afterwards.
- **Classroom sections:** one per week, named exactly like the week's page, such as `unit-1-thermodynamics/classroom/2026-12-07-week-1.md`. The site links each week to its section and back.

## Classroom sections

The office-hour records are raw and full of missing context, so they stay in `work/`, off the site. What we work out in each discussion goes instead into that week's classroom section, which revisits the week's material the way a professor revisits the textbook in lecture. Claude writes it after the office hour and revises it when a later discussion changes the picture. The way these sections are written is set out in [`course-plan.md`](course-plan.md#classroom-sections).

## How files move between me and Claude

Everything goes on `main`; there are no branches or pull requests. The weekly loop is:

1. I read the week's page on the site and do the reading, taking notes as I go.
2. I work the session's exercises, which are on the same page.
3. I push my notes and answers into the unit's folder in `work/`, ideally before the Sunday office hour so Claude can read them first.
4. Claude reads them, and we discuss them at the office hour. Claude commits the quiz and the raw record of the hour into `work/`.
5. Claude writes the week's classroom section from what we worked out, and commits it, with any change to the plan.

When the plan changes, Claude commits the change here and links the committed version in our chat. Pull before starting a session, since either side may have pushed.

## Staying on target

Claude, not me, proposes tangent readings, and only at an office hour after I've finished that week's four sessions. If I'm behind, the discussion time goes to catching up and no tangent is offered. If I fall more than a week behind, we re-plan the unit rather than squeeze it. Staying on target matters more to me than any one interesting digression.
