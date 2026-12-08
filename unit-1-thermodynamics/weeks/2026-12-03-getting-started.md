# Unit 1, Getting started: What is a thermodynamic system?

This short opening week runs from Thursday, December 3 to Sunday, December 6, 2026. It starts Unit 1, Thermodynamics, which runs from December 3 to December 20, 2026 and is read in Fermi's *Thermodynamics* (Dover). Fermi is cited by chapter and section title, because the Dover contents list is unnumbered. This week has a single reading session, on Thursday at 8 PM Pacific for about an hour, and the first office hour is on Sunday at 9 AM.

This is the first page of the course. The next week is [Week 1: The first and second laws](2026-12-07-week-1.md).

## The question

What counts as a thermodynamic system, and what is work?

## The reading session

### Thursday, December 3

Read Fermi's Introduction and chapter I, which covers "The state of a system and its transformations" and "Ideal or perfect gases."

**Problem 1 (work is not a state function).** Fermi takes the state of a fluid to be a point of the $(V, p)$ plane, and writes the work done *by* the system along a path $\gamma$ as $L(\gamma) = \int_\gamma p \, \mathrm{d}V$. A state variable such as the internal energy $U$ or the temperature $T$ is a function on that plane, so $\int_\gamma \mathrm{d}U = U(B) - U(A)$ for every path $\gamma$ from $A$ to $B$, and $\oint \mathrm{d}U = 0$ around every loop.

1. Let $A = (V_1, p_1)$ and $B = (V_2, p_2)$. Compute $L$ along the path that goes from $A$ at constant pressure to $(V_2, p_1)$ and then at constant volume to $B$, and along the path that goes first at constant volume to $(V_1, p_2)$ and then at constant pressure to $B$. Show that the answers are $p_1(V_2 - V_1)$ and $p_2(V_2 - V_1)$.
2. Conclude that no function $W(V, p)$ satisfies $\mathrm{d}W = p \, \mathrm{d}V$. Equivalently, show that $\mathrm{d}(p \, \mathrm{d}V) = \mathrm{d}p \wedge \mathrm{d}V \ne 0$, so the 1-form $p \, \mathrm{d}V$ is not even closed. Use Green's theorem to show that $L(\gamma)$ around a simple loop is the signed area the loop encloses.
3. Fermi's first law reads $\mathrm{d}U = \delta Q - \delta L$, with $\mathrm{d}U$ exact. Show that the heat form $\delta Q = \mathrm{d}U + p \, \mathrm{d}V$ is not exact either.

The third part sets up Fermi's chapter IV, where $1/T$ turns out to be an integrating factor for $\delta Q$, and the function it produces is the entropy.

**Problem 2 (a capacitor as a thermodynamic system).** Take a capacitor whose state is given by its charge $Q$ and temperature $T$, with the equation of state $V = Q/C(T)$, where $C(T)$ depends on temperature through the dielectric. The work done by the capacitor on the outside circuit is $\mathrm{d}L = -V \, \mathrm{d}Q$, which plays the role of $p \, \mathrm{d}V$ for a gas.

1. Compute the work done *on* the capacitor in charging it from 0 to $Q_0$ at fixed temperature, and show that it is $Q_0^2/2C(T)$.
2. Run the capacitor around this cycle: charge it from 0 to $Q_0$ at temperature $T_1$, heat it to $T_2$ at fixed charge $Q_0$, discharge it to 0 at $T_2$, and cool it back to $T_1$ at zero charge. Show that the net work done by the capacitor is $L = (Q_0^2/2)(1/C(T_2) - 1/C(T_1))$, and that this is the signed area of the cycle in the $(Q, V)$ plane.
3. Say for which sign of $\mathrm{d}C/\mathrm{d}T$ the cycle does net work on the outside circuit when $T_2 > T_1$.

## Office hour 0: Sunday, December 6, at 9 AM

This first office hour walks through the course plan. It also includes a short diagnostic quiz across mechanics, electromagnetism and quantum basics, so that we know which parts of the course you can skim.

## Where this shows up in electronics

The capacitor exercise is the first time the course treats a circuit element as a thermodynamic system, with $V \, \mathrm{d}Q$ playing the role that $-p \, \mathrm{d}V$ plays for a gas. The rest of Unit 1 builds on that idea and ends at two electronics results: Nyquist's argument that a resistor's noise can't depend on its material, and a battery's voltage as a free-energy difference.

## Where your work goes

Your notes for the session go in [`work/unit-1-thermodynamics/notes/`](../../work/unit-1-thermodynamics/notes/), in a file named by date and topic, such as `2026-12-03-work-and-state.md`, and your write-up of its exercises goes in `work/unit-1-thermodynamics/answers/`, in a file named by the session's date. The office hour's quiz, your answers and the raw record of the hour go in `work/unit-1-thermodynamics/office-hours/2026-12-06.md`. None of these files appear on the site. After the office hour, Claude writes what we worked out into this week's classroom section, `unit-1-thermodynamics/classroom/2026-12-03-getting-started.md`, and the site shows it beside this page.
