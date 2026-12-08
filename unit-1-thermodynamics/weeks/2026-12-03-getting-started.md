# Unit 1, Getting started: What is a thermodynamic system?

This short opening week runs from Thursday, December 3 to Sunday, December 6, 2026. It starts Unit 1, Thermodynamics, which runs from December 3 to December 20, 2026 and is read in Fermi's *Thermodynamics* (Dover). Fermi is cited by chapter and section title, because the Dover contents list is unnumbered. This week has a single reading session, on Thursday at 8 PM Pacific for about an hour, and the first office hour is on Sunday at 9 AM.

This is the first page of the course. The next week is [Week 1: The first and second laws](2026-12-07-week-1.md).

## The question

What counts as a thermodynamic system, and what is work?

## The reading session

### Thursday, December 3

Read Fermi's Introduction and chapter I, which covers "The state of a system and its transformations" and "Ideal or perfect gases."

**Problem 1 (work is not a state function).** Fermi takes the state of a fluid to be a point of the (V, p) plane, and writes the work done *by* the system along a path γ as L(γ) = ∫_γ p dV. A state variable such as the internal energy U or the temperature T is a function on that plane, so ∫_γ dU = U(B) − U(A) for every path γ from A to B, and ∮ dU = 0 around every loop.

1. Let A = (V₁, p₁) and B = (V₂, p₂). Compute L along the path that goes from A at constant pressure to (V₂, p₁) and then at constant volume to B, and along the path that goes first at constant volume to (V₁, p₂) and then at constant pressure to B. Show that the answers are p₁(V₂ − V₁) and p₂(V₂ − V₁).
2. Conclude that no function W(V, p) satisfies dW = p dV. Equivalently, show that d(p dV) = dp ∧ dV ≠ 0, so the 1-form p dV is not even closed. Use Green's theorem to show that L(γ) around a simple loop is the signed area the loop encloses.
3. Fermi's first law reads dU = δQ − δL, with dU exact. Show that the heat form δQ = dU + p dV is not exact either.

The third part sets up Fermi's chapter IV, where 1/T turns out to be an integrating factor for δQ, and the function it produces is the entropy.

**Problem 2 (a capacitor as a thermodynamic system).** Take a capacitor whose state is given by its charge Q and temperature T, with the equation of state V = Q/C(T), where C(T) depends on temperature through the dielectric. The work done by the capacitor on the outside circuit is dL = −V dQ, which plays the role of p dV for a gas.

1. Compute the work done *on* the capacitor in charging it from 0 to Q₀ at fixed temperature, and show that it is Q₀²/2C(T).
2. Run the capacitor around this cycle: charge it from 0 to Q₀ at temperature T₁, heat it to T₂ at fixed charge Q₀, discharge it to 0 at T₂, and cool it back to T₁ at zero charge. Show that the net work done by the capacitor is L = (Q₀²/2)(1/C(T₂) − 1/C(T₁)), and that this is the signed area of the cycle in the (Q, V) plane.
3. Say for which sign of dC/dT the cycle does net work on the outside circuit when T₂ > T₁.

## Office hour 0: Sunday, December 6, at 9 AM

This first office hour walks through the course plan. It also includes a short diagnostic quiz across mechanics, electromagnetism and quantum basics, so that we know which parts of the course you can skim.

## Where this shows up in electronics

The capacitor exercise is the first time the course treats a circuit element as a thermodynamic system, with V dQ playing the role that −p dV plays for a gas. The rest of Unit 1 builds on that idea and ends at two electronics results: Nyquist's argument that a resistor's noise can't depend on its material, and a battery's voltage as a free-energy difference.

## Where your work goes

Your notes for the session go in [`../notes/`](../notes/), in a file named by date and topic, such as `2026-12-03-work-and-state.md`. The office hour's quiz, your answers and the record of the hour go in `../office-hours/2026-12-06.md`.
