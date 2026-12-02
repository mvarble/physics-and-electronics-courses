# Physics and Electronics: Course Plan

Dec 2, 2026

**Why this order:** it follows the core of a university physics degree (thermal physics, classical mechanics, two semesters of electromagnetism, statistical mechanics, then quantum mechanics), each subject building on the one before. It also runs roughly in historical order, from Carnot's steam engines in 1824 to the quantum theory of solids around 1930.

## The goal

Fluency in physics deep enough that electronics feels intuitive, with the history alongside. Concretely, by the end of each unit you should be able to do three things without notes: derive its core results from a blank page, say who found each one, when, and what problem they were stuck on, and point to where it shows up on a circuit board or a datasheet.

The noise lecture is a sample of what owning a story looks like. It's the capstone of Unit 4, where you'll have every tool it needs.

At your level the hard part is the unknown unknowns, so the plan sets the questions. Every week opens with the question it answers, and a short history note on who answered it first.

## How the weeks work

- **Reading:** Monday to Thursday at 8 PM, one hour each, so four sessions a week.
- **Office hour:** Sunday at 9 AM, one hour, after the week's four sessions. It runs 15 minutes on your questions, 20 minutes on a quiz, 15 minutes on discussion, and 10 minutes previewing next week.
- **Missed sessions:** make a missed session up on Friday or Saturday if you can. If you can't, it moves to the next week and the whole schedule slides a week, rather than doubling up; I'll re-date the plan when that happens.
- **Tangents:** I propose the tangent readings, not you, and only at an office hour where you've finished the week's four sessions. If you're behind, the discussion slot goes to catching up and no tangent is offered. If you fall more than a week behind, we re-plan the unit rather than squeeze it.
- **Where you work:** keep a single notebook of derivations. Most exercises below are derivations, and that notebook is what you'll retell from at the end.

Every unit has the same shape: a question for each week, a history note, an electronics capstone, a review office hour, and an oral or written retelling at the end.

## The units at a glance

1. **Thermodynamics** (Fermi): Thu Dec 3 to Sun Dec 20, 2026.
2. **Classical mechanics** (Landau and Lifshitz): Mon Dec 21, 2026 to Sun Jan 31, 2027.
3. **Electromagnetism** (Griffiths ED): Mon Feb 1 to Sun May 9, 2027.
4. **Statistical mechanics and noise** (Reif): Mon May 10 to Sun Jul 25, 2027.
5. **Quantum mechanics** (Baggott and Griffiths QM): Mon Jul 26 to Sun Sep 26, 2027.
6. **Later topics:** from Mon Sep 27, 2027.

These dates assume nothing slips. Each missed week that isn't made up moves everything after it by a week, and I'll re-date the plan when that happens.

## Books and editions

You own four books and have bought two more. All six are used; nothing else is required until Unit 6.

- **Fermi, Thermodynamics (Dover):** Unit 1. Cited by chapter and section title, since the Dover contents list is unnumbered. Chapters VI and VII (gaseous reactions, dilute solutions) are chemistry and are skipped. Chapter VIII's thermionic section returns in Unit 4.
- **Landau and Lifshitz, Mechanics,** 3rd edition (1976): Unit 2. Arrives by Dec 14. Its § numbers are checked against the 3rd edition's own contents list. It's terse: expect one or two § per session, and expect to work every line.
- **Griffiths, Introduction to Electrodynamics,** 3rd edition (1999): Unit 3, and the transmission lines of Unit 4. Section numbers are checked against a 3rd-edition contents list. That list stops at sections, so the plan names subsections by topic. I found no 3rd-edition problem list, so no problem numbers are cited.
- **Reif, Fundamentals of Statistical and Thermal Physics** (McGraw-Hill 1965, reprinted by Waveland 2009): Unit 4. Arrives Thu Dec 10. Chapter 15 derives the Langevin equation, fluctuation–dissipation, Wiener–Khintchine and Nyquist's theorem in the language of the noise lecture. I couldn't check Reif's section numbers against a reliable source, so it's cited by chapter number and section title.
- **Griffiths, Introduction to Quantum Mechanics,** 2nd edition (2005): Unit 5. Section numbers are checked against the 2nd edition's contents list. This edition keeps 5.4 (Quantum statistical mechanics), which the 3rd edition dropped.
- **Baggott, The Quantum Story** (2011): it leads Unit 5. Each week opens with Baggott's chapter, with the experiment, the puzzle and who was stuck on what, and the Griffiths derivation follows as the answer to that puzzle. It appears earlier too, for Planck in 1900 and Einstein's 1905. Chapter numbers and titles are checked against a library catalogue record of the book's contents.

Two free readings come in Unit 4: Beenakker and Schönenberger, "Quantum Shot Noise", Physics Today, May 2003 (arXiv cond-mat/0605025), and Riley, Handbook of Frequency Stability Analysis, NIST Special Publication 1065 (2008), free from NIST.

## Unit 1: Thermodynamics (Dec 3 to Dec 20)

The laws that every circuit obeys whatever it's made of. Fermi gets you there in nine sessions. The thread running through the unit is the Legendre transform: temperature, pressure and the potentials are all slopes of an energy function, and you'll meet the same structure again in mechanics and in large deviations.

**Capstone:** two electronics results that come from thermodynamics alone. Nyquist's argument that a resistor's noise can't depend on what it's made of, and the voltage of a battery as a free-energy difference.

### Getting started (Dec 3 to Dec 6)

*Question:* what counts as a thermodynamic system, and what is work?

1. **Thu Dec 3:** Fermi, Introduction and chapter I (The state of a system and its transformations; Ideal or perfect gases). *Exercise:* show the work ∮p dV around a cycle depends on the path while the state variables don't. Then treat a capacitor as a thermodynamic system, with work V dQ in place of −p dV, and write its "equation of state".

**Office hour 0 (Sun Dec 6).** We walk through the plan, and I give a short diagnostic quiz across mechanics, electromagnetism and quantum basics, so we know what you can skim.

### Week 1 (Dec 7 to 10): The first and second laws

*Question:* why can't heat be turned into work for free, and why does that force a resistor to make noise?

*History:* Carnot wrote his Reflections on the Motive Power of Fire in 1824, when French engineers were worried about Britain's lead in steam engines, and he still believed heat was a fluid (caloric). Kelvin's absolute temperature (1848) and Clausius's reconciliation of Carnot with Joule's conservation of energy (1850) turned his argument into the second law.

1. **Mon Dec 7:** Fermi chapter II (The first law), all of it. *Exercise:* a capacitor charged to V discharges through a resistor in a heat bath at temperature T. Account for every joule of ½CV². Then derive pV^γ = constant for an adiabatic ideal gas.
2. **Tue Dec 8:** Fermi chapter III, the statement of the second law and the Carnot cycle. *Exercise:* get the Carnot efficiency for an ideal gas, and show Kelvin's and Clausius's statements imply each other.
3. **Wed Dec 9:** Fermi chapter III, absolute thermodynamic temperature and thermal engines. *Exercise:* two resistors at the same temperature are joined by a lossless line. If one delivered more noise power than the other, heat would flow between bodies at equal temperature. Write this as a violation of Clausius's statement in one paragraph, and explain why it forces the noise to be independent of the resistor's material. This is Nyquist's 1928 argument.
4. **Thu Dec 10:** Fermi chapter IV, the first three sections (some properties of cycles, the entropy, further properties of the entropy). *Exercise:* derive the Clausius inequality, then compute the entropy produced when the capacitor of Dec 7 discharges, and show it's ½CV²/T > 0.

**Office hour 1 (Sun Dec 13).** *Quiz:* the two statements of the second law and their equivalence; the Carnot efficiency; entropy as a state function; the entropy a resistor produces. *Discussion:* why a diode can't rectify its own thermal noise into a DC voltage.

### Week 2 (Dec 14 to 17): Entropy, the potentials and the battery

*Question:* which energy function is the right one when temperature, not entropy, is held fixed, and where does a battery's voltage come from?

*History:* Clausius named entropy in 1865. Gibbs set out the thermodynamic potentials in the 1870s, and Helmholtz applied free energy to galvanic cells in 1882, which is where the cell's voltage gets its thermodynamic meaning.

1. **Mon Dec 14:** Fermi chapter IV, the rest (the entropy of a system on a (V, p) diagram, Clapeyron's equation, Van der Waals' equation, the last skimmed). *Exercise:* compute S(T, V) for an ideal gas and the entropy change in a free expansion, and explain why it's irreversible.
2. **Tue Dec 15:** Fermi chapter V, the free energy and the thermodynamic potential at constant pressure. *Exercise:* starting from U(S, V), write F(T, V) and G(T, p) as Legendre transforms, with T = ∂U/∂S and p = −∂U/∂V as the slopes. Derive the Maxwell relations, and show −ΔF is the maximum work at fixed temperature. Keep this page; mechanics and large deviations reuse it.
3. **Wed Dec 16:** Fermi chapter V, the phase rule (skim) and the thermodynamics of the reversible electric cell. *Exercise:* show a cell's EMF is −ΔG per unit charge transferred, derive the Gibbs–Helmholtz relation for how the EMF changes with temperature, and say what that predicts about heating or cooling while it discharges.
4. **Thu Dec 17:** Written retelling. *Exercise:* without notes, write one page: Carnot to Clausius to Gibbs, the key derivations (Carnot efficiency, entropy, the potentials as Legendre transforms), and the two electronics links (Nyquist's argument and the battery). Check it against Fermi and mark what you missed.

**Office hour 2 (Sun Dec 20): review and oral.** You tell the unit's story and I interrupt with "why" questions. *Quiz:* the Legendre structure of U, F, H and G; a Maxwell relation from scratch; the cell's EMF and its temperature coefficient. Unit 1 counts as owned when you can derive the Carnot efficiency, the entropy and the potentials from a blank page and say who did each and why.

## Unit 2: Classical mechanics (Dec 21 to Jan 31)

Least action, conservation laws, oscillations and Hamilton's equations, from Landau and Lifshitz. Nearly every later unit speaks this language: statistical mechanics counts phase space, electromagnetism has a Lagrangian, and quantum mechanics starts from Hamilton's equations.

**Capstone:** the LC circuit as a Hamiltonian system, with charge as coordinate and flux as momentum, then resonance and Q once a resistor is added. The unit ends with the Legendre bridge from mechanics to your own field.

### Week 1 (Dec 21 to 24): Least action and conservation laws

*Question:* why does nature pick the path it does, and where do conservation laws come from?

*History:* Maupertuis proposed a principle of least action in 1744; Euler and Lagrange made it a calculus, and Lagrange's Analytical Mechanics (1788) famously has no diagrams. Noether's theorem tying symmetries to conservation laws came in 1918.

1. **Mon Dec 21:** L&L chapter I, §1 (Generalised co-ordinates) and §2 (The principle of least action). *Exercise:* derive the Euler–Lagrange equation from δS = 0 with fixed endpoints. Write the LC circuit's Lagrangian, L = ½L·q̇² − q²/2C, and recover the circuit equation.
2. **Tue Dec 22:** L&L §3 to §5 (Galileo's relativity principle, the Lagrangian for a free particle, the Lagrangian for a system of particles). *Exercise:* follow L&L's argument that a free particle's Lagrangian must be quadratic in velocity. Then try to write a Lagrangian of this kind for an RLC circuit, and find where the resistor breaks it.
3. **Wed Dec 23:** L&L chapter II, §6 to §8 (Energy, momentum, centre of mass). *Exercise:* derive energy conservation from time-translation invariance, and state the general pattern (Noether's theorem). Which symmetry of the LC circuit gives its conserved quantity?
4. **Thu Dec 24:** L&L §9 (Angular momentum) and §10 (Mechanical similarity). *Exercise:* derive the virial theorem for a potential of degree k, and compare ⟨T⟩ with ⟨U⟩ for the harmonic oscillator and for gravity. Thu Dec 24 is Christmas Eve; if you skip it, make it up that weekend or let it slide a week.

**Office hour 3 (Sun Dec 27).** *Quiz:* Euler–Lagrange from least action; Noether's theorem with one example; the LC Lagrangian. *Discussion:* why a resistor has no Lagrangian, and how a heat bath puts it back (we return to this in Unit 4).

### Week 2 (Dec 28 to 31): Orbits and scattering

*Question:* how did planetary orbits and alpha particles each reveal the structure of the world?

*History:* Kepler found his laws from Tycho's data (1609 and 1619), and Newton derived them in the Principia (1687). In Manchester, Geiger and Marsden's alpha particles bounced back off gold foil, and Rutherford explained it with a nucleus in 1911. That model's instability is where the quantum story begins.

1. **Mon Dec 28:** L&L chapter III, §11 (Motion in one dimension) and §12 (the potential energy from the period of oscillation, skim). *Exercise:* use §11's period integral to find the period of a pendulum at large amplitude, and say why Huygens wanted a pendulum whose period doesn't depend on amplitude.
2. **Tue Dec 29:** L&L §13 (The reduced mass) and §14 (Motion in a central field). *Exercise:* reduce the two-body problem to one body in an effective potential, and find the conditions for a circular orbit and for its stability.
3. **Wed Dec 30:** L&L §15 (Kepler's problem). *Exercise:* derive the conic orbits, and show the Laplace–Runge–Lenz vector is conserved and points along the major axis.
4. **Thu Dec 31:** L&L chapter IV, §18 (Scattering) and §19 (Rutherford's formula). *Exercise:* derive Rutherford's cross-section, and explain why the large-angle tail meant the positive charge sits in a tiny nucleus. Thu Dec 31 is New Year's Eve; the same rule applies.

**Office hour 4 (Sun Jan 3).** *Quiz:* the effective potential; Kepler's orbits; Rutherford's formula. *Discussion:* an orbiting electron should radiate its energy away within nanoseconds, so why do atoms exist? We meet the radiation in Unit 3 and the answer in Unit 5.

### Week 3 (Jan 4 to 7): Oscillations, with and without friction

*Question:* why does almost everything near equilibrium oscillate, and what decides how sharp a resonance is?

*History:* Huygens built the pendulum clock in 1656 and noticed two clocks on one beam synchronizing. Rayleigh's Theory of Sound (1877) introduced the dissipation function and set out resonance in the form engineers still use.

1. **Mon Jan 4:** L&L chapter V, §21 (Free oscillations in one dimension) and §22 (Forced oscillations). *Exercise:* find the oscillator's response to an impulse (its Green's function), and use it for an LC circuit driven by a voltage source.
2. **Tue Jan 5:** L&L §23 (Oscillations of systems with more than one degree of freedom), skimming §24 (Vibrations of molecules). *Exercise:* find the normal modes of two LC tanks coupled by a capacitor, and the splitting of their frequencies as the coupling grows.
3. **Wed Jan 6:** L&L §25 (Damped oscillations). *Exercise:* use L&L's dissipative function to write the RLC equation, find the decay rate and Q, and sketch the ring-down.
4. **Thu Jan 7:** L&L §26 (Forced oscillations under friction). *Exercise:* write the susceptibility χ(ω), show the power absorbed is set by Im χ, and show the resonance's width is ω₀/Q. Keep this page; in Unit 4 Im χ becomes the fluctuation–dissipation theorem.

**Office hour 5 (Sun Jan 10).** *Quiz:* normal modes; Q from the damping; the susceptibility and where the power goes. *Discussion:* what a resonator's bandwidth has to do with how long it remembers.

### Week 4 (Jan 11 to 14): Hamilton's equations

*Question:* what changes if position and momentum are treated as equals?

*History:* Hamilton reformulated mechanics in 1834 and 1835 by carrying over his theory of optics, where light rays and wavefronts had the same relationship as paths and action. Faraday saw parametric resonance in vibrating liquids in 1831, and Rayleigh explained it in 1883.

1. **Mon Jan 11:** L&L §27 (Parametric resonance), skimming §28 and §29 (anharmonic oscillations and resonance in non-linear oscillations). *Exercise:* find the first instability band of an oscillator whose frequency is modulated at twice its natural frequency, and explain how a varactor parametric amplifier uses it.
2. **Tue Jan 12:** L&L chapter VII, §40 (Hamilton's equations), skimming §41 (The Routhian). *Exercise:* do the Legendre transform geometrically: momentum is the slope of L in the velocity, p = ∂L/∂q̇. Show convexity in q̇ makes it invertible, check that p is the flux Φ = LI for the LC circuit, and compare with Fermi's potentials from Dec 15.
3. **Wed Jan 13:** L&L §42 (Poisson brackets). *Exercise:* show {q, Φ} = 1 for the LC circuit, write its time evolution as df/dt = {f, H}, and show that any quantity whose bracket with H vanishes is conserved.
4. **Thu Jan 14:** L&L §43 (The action as a function of the co-ordinates) and §44 (Maupertuis' principle). *Exercise:* show ∂S/∂q = p and ∂S/∂t = −H, and compute S(q, t) for a free particle.

**Office hour 6 (Sun Jan 17).** *Quiz:* Hamilton's equations from the Legendre transform; Poisson brackets and conservation; ∂S/∂q = p. *Discussion:* how the Poisson bracket becomes the commutator, a preview of Unit 5.

### Week 5 (Jan 18 to 21): Phase space, Hamilton–Jacobi and adiabatic invariants

*Question:* what is conserved about a whole cloud of possible states, and what survives when a system is changed slowly?

*History:* Liouville's theorem (1838) and Jacobi's equation came out of Hamilton's work in the 1830s. Ehrenfest's adiabatic principle (1910s) explained why Bohr and Sommerfeld quantized the action ∮p dq, the bridge from this week to the old quantum theory.

1. **Mon Jan 18:** L&L §45 (Canonical transformations). *Exercise:* show the change to action–angle variables for an oscillator is canonical, and write the LC circuit's energy as ω times its action.
2. **Tue Jan 19:** L&L §46 (Liouville's theorem). *Exercise:* prove it, and say why it makes "uniform on phase-space volume" a sensible starting measure for statistical mechanics.
3. **Wed Jan 20:** L&L §47 (The Hamilton–Jacobi equation) and §48 (Separation of the variables, skim). *Exercise:* solve the Hamilton–Jacobi equation for the oscillator, and note how S plays the role of a wavefront's phase.
4. **Thu Jan 21:** L&L §49 (Adiabatic invariants), skimming §50 and §51. *Exercise:* show E/ω stays fixed for an oscillator whose frequency changes slowly, then apply it to an LC tank tuned slowly by a varactor. Then read Baggott chapter 3, "A little bit of reality" (Manchester, 1913), for what Bohr did with this idea.

**Office hour 7 (Sun Jan 24): review.** A cumulative quiz on the unit so far: Lagrangian and Hamiltonian mechanics, oscillations and resonance, canonical transformations and adiabatic invariants. Then your questions.

### Week 6 (Jan 25 to 28): The capstone and the Legendre bridge

*Question:* why is momentum a slope, and why does the same structure run through thermodynamics, mechanics and the large deviations of noise?

*History:* Cramér's large-deviation theorem (1938) and Freidlin and Wentzell's action for small-noise diffusions (1970s) brought Legendre transforms into probability, and Pontryagin's maximum principle (1950s) brought a costate that behaves exactly like momentum into optimal control.

1. **Mon Jan 25:** The LC capstone. *Exercise:* treat the LC tank in full as a Hamiltonian system: the Lagrangian, H, the phase-space ellipse and its action. Then add R and get Q, the bandwidth Δω = ω₀/Q and the ring-down. Compute Q for 10 µH, 100 pF and 1 Ω in series, and compare the impedance of series and parallel resonance.
2. **Tue Jan 26:** The bridge, part one. *Exercise:* for dX = b(X) dt + σ dW, the Freidlin–Wentzell action has the Lagrangian L(x, ẋ) = (ẋ − b(x))²/(2σ²). Legendre-transform it to H(x, p) = b(x)·p + ½σ²p², and recognize H as the cumulant generating function of the noise increment per unit time; for a jump–diffusion, add ∫(e^{pz} − 1) ν(dz). Then solve the stationary Hamilton–Jacobi equation H(x, V′(x)) = 0 for an Ornstein–Uhlenbeck process, and check that the quasi-potential gives its Gaussian stationary density. In Unit 4 that density becomes the Boltzmann factor of an RC circuit.
3. **Wed Jan 27:** The bridge, part two. *Exercise:* build a table of Legendre dualities. For each pair, name the variable, its conjugate slope and what convexity buys you: Lagrangian and Hamiltonian; rate function and cumulant generating function; energy and free energy (from Fermi); and the costate in Pontryagin's maximum principle, read as a momentum.
4. **Thu Jan 28:** Written retelling. *Exercise:* without notes, write about two pages: mechanics from least action to Hamilton–Jacobi, with who did what and why, the LC capstone, and why momentum is a slope. Check it against L&L and your table.

**Office hour 8 (Sun Jan 31): the bridge and the oral.** You present your table of dualities and retell the unit, and I interrupt with "why" questions. *Quiz:* the Freidlin–Wentzell Hamiltonian as a cumulant generating function; the quasi-potential from Hamilton–Jacobi; Q and bandwidth. Unit 2 counts as owned when you can derive Euler–Lagrange, Noether, the damped and driven oscillator and Hamilton's equations from a blank page.

## Unit 3: Electromagnetism (Feb 1 to May 9)

Griffiths cover to cover, minus the parts of chapter 1 you know as a mathematician. This is the longest unit: fourteen weeks at about one section a session. That pace is brisk for Griffiths, so expect to use the make-up days.

**Capstones:** the capacitor and the inductor from their fields; lumped circuits as the slow, small limit of Maxwell's equations; impedance; transmission lines and why cables are 50 Ω; radiation and antennas.

The weeks below give each week's sections and its key exercise. I'll split each week into four sessions at the oral before the unit starts, so the split reflects what you found hard.

- **Week 1 (Feb 1 to 4).** *Question:* how does a field let charges act at a distance? Griffiths ED 1.5 and 1.6 (the delta function, the theory of vector fields; skim the rest of chapter 1), 2.1 (The electrostatic field), 2.2 (Divergence and curl of electrostatic fields). *Key exercise:* Gauss's law from Coulomb's law using the delta function. *History:* Coulomb's torsion balance (1785) gave the inverse-square law; Faraday's field lines (1830s and 1840s) gave the picture.
- **Week 2 (Feb 8 to 11).** *Question:* where is the energy stored in a charged capacitor? 2.3 (Electric potential), 2.4 (Work and energy in electrostatics), 2.5 (Conductors), and a problem session. *Key exercise:* ½CV² from the field energy density for a parallel-plate capacitor. *History:* the Leyden jar (1745) was the first capacitor, decades before anyone knew what charge was.
- **Week 3 (Feb 15 to 18).** *Question:* how do you solve for fields when you only know the boundaries? 3.1 (Laplace's equation), 3.2 (The method of images), 3.3 (Separation of variables), 3.4 (Multipole expansion). *Key exercise:* the capacitance of a wire over a ground plane by images, the start of a PCB trace's model. *History:* Green's self-published 1828 essay introduced the potential function and his Green's functions.
- **Week 4 (Feb 22 to 25).** *Question:* why does putting a dielectric in a capacitor raise C, and what does it cost? 4.1 and 4.2 (Polarization, the field of a polarized object), 4.3 (Electric displacement), 4.4 (Linear dielectrics), then the capacitor capstone. *Key exercise:* the force pulling a dielectric slab into a capacitor, from the energy. *History:* Faraday measured dielectric constants in 1837.
- **Week 5 (Mar 1 to 4).** *Question:* how do currents make magnetic fields? 5.1 (The Lorentz force law), 5.2 (The Biot–Savart law), 5.3 (Divergence and curl of B), 5.4 (Magnetic vector potential). *Key exercise:* the field inside a solenoid both ways, by Biot–Savart and by Ampère's law. *History:* Ørsted saw a current deflect a compass needle in 1820, and Ampère and Biot and Savart had the force laws within months.
- **Week 6 (Mar 8 to 11).** *Question:* what does an iron core do to an inductor, and why does it saturate? 6.1 and 6.2 (Magnetization, the field of a magnetized object), 6.3 (The auxiliary field H), 6.4 (Linear and nonlinear media), then the inductor capstone. *Key exercise:* the inductance of a toroid with and without a core, and where hysteresis loss comes from. *History:* Weiss's domains (1907) explained ferromagnetism, though not why it exists; that needs quantum mechanics.
- **Week 7 (Mar 15 to 18).** *Question:* why does a changing magnetic field push charges around a loop? 7.1 (Electromotive force: Ohm's law, emf, motional emf), 7.2 (Electromagnetic induction: Faraday's law, then inductance and magnetic energy, two sessions), and a problem session. *Key exercise:* Drude's σ = nq²τ/m with τ for copper, then a transformer's voltage ratio from Faraday's law. *History:* Faraday discovered induction in 1831.

**Office hour (Sun Mar 21): mid-unit review.** A cumulative quiz on statics, materials and induction.

- **Week 8 (Mar 22 to 25).** *Question:* what did Maxwell add, and where does the energy in a circuit actually flow? 7.3 (Maxwell's equations: the displacement current, then Maxwell's equations in matter and boundary conditions), 8.1 (Charge and energy: the Poynting theorem), 8.2 (Momentum, skim). *Key exercise:* the Poynting vector around a resistor carrying current, showing the energy enters from the field outside the wire. *History:* Maxwell added the displacement current in the early 1860s and published his theory in 1865; Poynting's theorem followed in 1884.
- **Week 9 (Mar 29 to Apr 1).** *Question:* when is Kirchhoff's circuit theory exact, and what breaks when it isn't? The lumped-circuit capstone, four sessions. *Key exercises:* derive Kirchhoff's laws as the limit of Maxwell's equations for circuits much smaller than a wavelength; define R, L and C from fields; work with phasors and impedance Z = R + jωL + 1/(jωC); then redo Unit 2's RLC resonance in impedance language. *History:* Kirchhoff's circuit laws date from 1845, and Steinmetz brought complex numbers to AC circuits in 1893.
- **Week 10 (Apr 5 to 8).** *Question:* what is light, and why can't a radio wave get into a block of metal? 9.1 (Waves in one dimension), 9.2 (Electromagnetic waves in vacuum), 9.3 (Electromagnetic waves in matter), 9.4 (Absorption and dispersion: conductors and skin depth). *Key exercise:* the skin depth of copper at 1 MHz and at 1.5 GHz, and what it means for a PCB trace. *History:* Weber and Kohlrausch measured a speed of about 3 × 10⁸ m/s from electrical units in 1856; Maxwell recognized it as the speed of light.
- **Week 11 (Apr 12 to 15).** *Question:* why is nearly every RF cable 50 Ω? 9.4 (dispersion, the rest), 9.5 (Guided waves: wave guides, then the coaxial line), then the transmission-line capstone, part one. *Key exercise:* the telegrapher's equations from distributed L and C, the speed 1/√(LC) and the impedance √(L/C). *History:* Kelvin's theory of the 1858 transatlantic cable, and Heaviside's telegrapher's equations in the 1880s.
- **Week 12 (Apr 19 to 22).** *Question:* how do potentials carry the news that a charge moved? The transmission-line capstone, part two, then 10.1 (The potential formulation), 10.2 (Continuous distributions: retarded potentials), 10.3 (Point charges, skim). *Key exercises:* reflection Γ = (Z_L − Z₀)/(Z_L + Z₀), the quarter-wave transformer, and why 50 Ω sits between air coax's lowest-loss impedance (about 77 Ω) and its highest-power one (about 30 Ω). *History:* coaxial cable was patented at AT&T in 1929.
- **Week 13 (Apr 26 to 29).** *Question:* how does an antenna turn current into radiation, and what is radiation resistance? 11.1 (Dipole radiation: electric, then magnetic), 11.2 (Point charges: the Larmor formula), then the antenna capstone. *Key exercise:* the radiation resistance of a short dipole and why a half-wave dipole is about 73 Ω, then the size of a GNSS L1 antenna. *History:* Hertz made and detected radio waves in 1887 and 1888; Larmor's formula (1897) is the radiation that dooms the classical atom of Unit 2.
- **Week 14 (May 3 to 6).** *Question:* why do electric and magnetic fields mix when you move, and what did that do to physics? 12.1 (The special theory of relativity, two sessions), 12.3 (Relativistic electrodynamics: magnetism as a relativistic effect), and the written retelling. Skim 12.2. *Key exercise:* the force on a charge beside a current-carrying wire, worked in two frames. *History:* Einstein's 1905 paper started from an asymmetry in Maxwell's theory of a magnet and a coil; read Baggott chapter 2, "Annus Mirabilis" (Bern, 1905), alongside.

**Office hour (Sun May 9): the oral.** You retell the unit, from Coulomb to antennas, and I interrupt with "why" questions. Unit 3 counts as owned when you can derive ½CV², Faraday's law, the wave equation, the telegrapher's equations and 50 Ω, and the Larmor formula from a blank page.

## Unit 4: Statistical mechanics and noise (May 10 to Jul 25)

Reif, built up to the noise lecture. The first six weeks are statistical mechanics proper; the last five are the noise lecture, rebuilt from what you now know. Its quantum pieces (transmission probabilities, tunneling times) are taken as given here and derived in Unit 5.

**Capstone:** the noise lecture: Johnson–Nyquist noise and kT/C, fluctuation–dissipation, shot noise and full counting statistics, 1/f noise, and the Allan variance of your own IMU data.

The first six weeks are given week by week; I'll split them into sessions at the Unit 3 oral. The noise weeks are already written session by session.

- **Week 1 (May 10 to 13).** *Question:* how does counting microstates give temperature? Reif chapter 1 (skim; you know random walks), chapter 2 (Statistical description of systems of particles, two sessions), and the start of chapter 3 (Statistical thermodynamics). *Key exercise:* the density of states of an ideal gas and why it grows so fast with energy. *History:* Boltzmann's counting argument (1877), S = k log W.
- **Week 2 (May 17 to 20).** *Question:* why does the second law hold, when every collision is reversible? Reif chapter 3 (thermal interaction, temperature, entropy), chapter 4 (Macroscopic parameters, skim), chapter 5 (Simple applications of macroscopic thermodynamics, skim; it's Fermi again). *Key exercise:* β = ∂ln Ω/∂E, and why two systems in contact end at equal β. *History:* Loschmidt's reversibility objection (1876) and Boltzmann's statistical answer.
- **Week 3 (May 24 to 27).** *Question:* what is the probability of a state when the system sits in a heat bath? Reif chapter 6 (Basic methods and results of statistical mechanics: ensembles, the canonical distribution, mean values, the grand canonical distribution). *Key exercises:* the canonical distribution as the maximum-entropy measure at fixed mean energy, and Var(E) = kT²C_V. *History:* Gibbs's Elementary Principles in Statistical Mechanics (1902) introduced the ensembles.
- **Week 4 (May 31 to Jun 3).** *Question:* why does every quadratic degree of freedom get ½kT, and what does that make the noise on a capacitor? Reif chapter 7 (Simple applications of statistical mechanics: partition functions, the ideal gas, equipartition, paramagnetism, the Maxwell velocity distribution). *Key exercise:* ⟨V²⟩ = kT/C and ⟨I²⟩ = kT/L for an LC circuit as a Gaussian integral over the phase space of Unit 2; check √(kT/C) = 64 µV for 1 pF at 300 K. *History:* Maxwell's velocity distribution (1860) and the equipartition puzzles that bothered the 19th century.
- **Week 5 (Jun 7 to 10).** *Question:* what goes wrong with equipartition at high frequency, and how did Planck fix it? Reif chapter 9 (Quantum statistics of ideal gases: identical particles, Bose–Einstein and Fermi–Dirac, the photon gas and black-body radiation, conduction electrons in metals). Open with Baggott chapter 1, "The most strenuous work of my life" (Berlin, December 1900). *Key exercise:* Planck's law from counting modes, and where it leaves kT behind. *History:* Planck's quantum (1900); Fermi and Dirac's statistics (1926).
- **Week 6 (Jun 14 to 17).** *Question:* how fast do electrons move in a wire, how often do they collide, and how do they get out of a hot cathode? Reif chapter 12 (Elementary kinetic theory of transport processes: mean free path, electrical conductivity; two sessions), Fermi chapter VIII's section "Thermal ionization of a gas; thermionic effect", and a written mid-unit summary. *Key exercise:* the T²e^{−W/kT} scaling of thermionic emission from the Fermi–Dirac tail, the current in Schottky's tubes. *History:* Drude's electron gas (1900), Richardson's thermionic law (1901).

**Office hour (Sun Jun 20): mid-unit review.** A cumulative quiz on ensembles, equipartition and quantum statistics.

### Noise week 1 (Jun 21 to 24): The resistor as a black body

*Question:* how much noise does a resistor make, and why exactly 4kTR?

*History:* Johnson measured the noise at Bell Labs and Nyquist derived it, in back-to-back Physical Review papers in 1928. Einstein's 1905 Brownian motion paper had already tied fluctuation to friction; read Baggott chapter 2 again for its place in that year.

1. **Mon Jun 21:** No reading; this is the reconstruction, using your transmission-line notes from Unit 3. *Exercise:* short the ends of a line of length ℓ, count its modes per hertz, give each one kT, and get the power kT·Δf flowing each way. Convert that to 4kTR as an open-circuit voltage, then check 4 nV/√Hz for 1 kΩ and about 0.5 µV over 20 kHz.
2. **Tue Jun 22:** No reading. *Exercise:* replace kT with Planck's hf/(e^{hf/kT} − 1). Find where the correction reaches 10% at 300 K and at 4 K, and check the lecture's 6 THz. Then derive −174 dBm/Hz from kT at 290 K, and find how far below thermal noise a GPS L1 C/A signal sits in its 2 MHz band.
3. **Wed Jun 23:** Reif chapter 15, the Brownian motion sections: the Langevin equation and the mean-square displacement. *Exercise:* derive Einstein's relation D = kT/γ from the Langevin equation and equipartition. Name the step where physics enters and probability alone wouldn't give the answer.
4. **Thu Jun 24:** Reif chapter 15, the relation between dissipation and the fluctuating force, and correlation functions and the friction constant. *Exercise:* write γ as an integral of the force autocorrelation. This is the Green–Kubo form; say what it means for a resistor.

**Office hour (Sun Jun 27).** *Quiz:* Nyquist's derivation in five spoken steps; the factor of 4; −174 dBm/Hz; Einstein's relation; Green–Kubo. *Discussion:* C/N₀ and correlator integration in a GNSS receiver.

### Noise week 2 (Jun 28 to Jul 1): Fluctuation–dissipation

*Question:* why does only dissipation make noise, and what is an RC circuit as a random process?

*History:* Callen and Welton proved the general fluctuation–dissipation theorem in 1951. Wiener (1930) and Khintchine (1934) independently tied the spectrum to the autocorrelation.

1. **Mon Jun 28:** Reif chapter 15, Fourier analysis of random functions, ensemble and time averages, and the Wiener–Khintchine relations. *Exercise:* write one page of conventions that you'll use for the rest of the course: one-sided versus two-sided spectral densities, f versus ω, and where the 2s and 2πs go.
2. **Tue Jun 29:** Reif chapter 15, its two Nyquist sections, "Nyquist's theorem" and "Nyquist's theorem and equilibrium conditions". *Exercise:* compare Reif's derivation with your transmission-line one. What does each assume that the other doesn't? Then do Reif's end-of-chapter problem on Wiener–Khintchine and Nyquist (problem 14 in the problem list I checked).
3. **Wed Jun 30:** No reading. *Exercise:* write the RC circuit as an SDE, C dV = −(V/R) dt + current noise with spectral density 4kT/R. Get the Lorentzian spectrum, the corner 1/(2πRC), and the stationary variance kT/C with R cancelling; then check that Unit 2's quasi-potential gives the Boltzmann factor e^{−CV²/2kT}. Then do correlated double sampling: find the variance of V(t + Δt) − V(t) and show it vanishes as Δt/RC → 0.
4. **Thu Jul 1:** Reif chapter 15, the last section on fluctuations and the Onsager relations (skim). *Exercise:* take S_V(f) = 4kT·Re Z(f), apply it to R in parallel with C, integrate to recover kT/C, and show that an ideal L or C adds no noise of its own. Then check it against Im χ from Unit 2 (§26), using your conventions page.

**Office hour (Sun Jul 4).** Independence Day; if you'd rather, we move it to Sat Jul 3 or Mon Jul 5. *Quiz:* the RC circuit as an OU process; the Re Z form and why only dissipation hums; correlated double sampling. *Discussion:* why white noise is a fair idealization at 10⁻¹⁴ s collision times, why the noise is Gaussian, and why Itô versus Stratonovich doesn't matter here.

### Noise week 3 (Jul 5 to 8): Charge comes in lumps

*Question:* what does the graininess of charge add to a current, and what can the counting statistics tell you about a conductor?

*History:* Schottky predicted shot noise in vacuum tubes in 1918. Levitov and Lesovik's full counting statistics (1993) turned it into a large-deviations problem, which is where your dissertation meets the physics directly.

1. **Mon Jul 5:** No reading. *Exercise:* derive Schottky's 2qI from Campbell's theorem, and check 18 pA/√Hz at 1 mA. Then take a diode with small-signal resistance r = kT/(qI). Compare its shot noise with the thermal noise 4kT/r would predict, and explain the factor of 2.
2. **Tue Jul 6:** No reading. *Exercise:* let a channel make n independent attempts, each passing with probability T (Unit 5 derives T for a barrier). Get the binomial count, its Fano factor 1 − T, and the limit T → 0 that recovers Poisson.
3. **Wed Jul 7:** No reading. *Exercise:* at zero temperature a single channel gets eVt/h attempts in time t (taken as given until Unit 5). Write the cumulant generating function of transferred charge, apply Gärtner–Ellis, and compare the rate function with the Poisson one. Say where the third cumulant shows the asymmetry.
4. **Thu Jul 8:** Beenakker and Schönenberger, "Quantum Shot Noise" (Physics Today, 2003), in full. *Exercise:* list each Fano factor the article gives (tunnel junction, diffusive wire, chaotic cavity, ballistic point contact) with the physical reason for each.

**Office hour (Sun Jul 11).** *Quiz:* 2qI and its numbers; the diode's factor of 2; the binomial Fano factor; the four Fano factors and their reasons. *Discussion:* full counting statistics as large deviations theory, and what your jump-diffusion results would say about a conductor.

### Noise week 4 (Jul 12 to 15): Long memory, and Allan's fix

*Question:* where does 1/f noise come from, and how do you measure a process whose variance never converges?

*History:* Johnson saw flicker noise in vacuum tubes in 1925. McWhorter's trap model came in 1957 and Hooge's empirical law in 1969. Allan, working on atomic clocks, proposed his variance in 1966.

1. **Mon Jul 12:** No reading. *Exercise:* for a diffusive wire, the transmissions are distributed as ρ(T) ∝ 1/(T√(1 − T)). Show the Fano factor is exactly 1/3, which is Beenakker and Büttiker's result.
2. **Tue Jul 13:** No reading. *Exercise:* derive the spectrum of a random telegraph signal with rates λ₊ and λ₋, and check that it's Lorentzian. Then take a trap at depth x in an oxide, with capture time τ ∝ e^{2κx} (derived from tunneling in Unit 5), and x uniform on an interval. Superpose the Lorentzians, show S(f) ∝ 1/f between the corners, and find how it bends outside them. This is McWhorter's model. Find the 1/f corner on the noise-density plot of an op amp datasheet you use at work.
3. **Wed Jul 14:** No reading. *Exercise:* show that the sample variance of a 1/f process over a record of length T grows like log T, so it never converges. Then write Hooge's law, S_R/R² = α/(Nf), and say what it assumes that McWhorter's model doesn't.
4. **Thu Jul 15:** Riley, NIST SP 1065, the chapters on the Allan variance and on power-law noise. *Exercise:* write the Allan variance as ∫S(f)|H(f)|² df with |H(f)|² = 2sin⁴(πfτ)/(πfτ)². Compute it for white, flicker and random-walk noise, and get the slopes −½, 0 and +½ on the Allan deviation plot. Check the flicker floor's constant, √(2 ln 2/π) ≈ 0.664.

**Office hour (Sun Jul 18).** *Quiz:* the Fano factor of 1/3; the telegraph spectrum; McWhorter's 1/f; why the variance of 1/f noise diverges; the Allan slopes. *Discussion:* McWhorter versus Hooge, and what each predicts for a cleaner device.

### Noise week 5 (Jul 19 to 22): Your own IMU, and the retelling

*Question:* can you read your own sensor's noise physics off a plot, and tell the whole story from memory?

*History:* the Allan deviation became the standard language for gyroscope datasheets when inertial sensors adopted it from the atomic clock community.

1. **Mon Jul 19:** No reading. *Exercise:* compute and plot the Allan deviation of a long static IMU recording of your own (from the fusion box project, say).
2. **Tue Jul 20:** No reading. *Exercise:* read angle random walk, bias instability and rate random walk off yesterday's plot, and compare them with the datasheet. Then ask how many first-order Gauss–Markov states you'd need to mimic the flat floor over a decade of τ in a factor graph. That's McWhorter's construction run in reverse.
3. **Wed Jul 21:** Review. *Exercise:* without notes, write part one of the story (thermal noise) in about a page, then check it against the noise lecture and mark what you missed.
4. **Thu Jul 22:** The retelling. *Exercise:* without notes, write the whole noise story in four parts, about a page each: history, the key derivation and the electronics link. Check it against the lecture.

**Office hour (Sun Jul 25): the oral.** You tell the noise story and I interrupt with "why" questions. Unit 4 counts as owned when you can derive the canonical distribution, equipartition, Planck's law, 4kTR, kT/C, 2qI, the binomial Fano factor, McWhorter's 1/f and the Allan slopes from a blank page, and place each in its history and on a datasheet.

## Unit 5: Quantum mechanics (Jul 26 to Sep 26)

Baggott leads. Each week opens with his chapter: the experiment, the puzzle, and who was stuck on what. Griffiths then gives the derivation that answers it. By now you know why classical physics failed: equipartition at high frequency (Unit 4), the radiating atom (Units 2 and 3).

**Capstone:** tunneling, band structure and the diode, and closing Unit 4's loops: the barrier's transmission probability and McWhorter's tunneling times.

The weeks below are given week by week; I'll split them into sessions at the Unit 4 oral.

- **Week 1 (Jul 26 to 29).** *Question:* if light comes in lumps and atoms emit only certain colours, what replaces Newton's equation? Baggott chapter 2, "Annus Mirabilis" (Bern, 1905), for the photoelectric effect; chapter 3, "A little bit of reality" (Manchester, 1913); chapter 4, "La Comédie Française" (Paris, 1923); then Griffiths QM 1.1 (The Schrödinger equation). *Key exercises:* the Bohr atom from Bohr–Sommerfeld quantization of the action (Unit 2, §49), and de Broglie's wavelength for an electron at 1 eV.
- **Week 2 (Aug 2 to 5).** *Question:* what is the wave function a wave of, and why can't position and momentum both be sharp? Baggott chapter 8, "Ghost field" (Oxford, 1926), and chapter 10, "The uncertainty principle" (Copenhagen, 1927); Griffiths 1.2 to 1.6 (statistical interpretation, probability, normalization, momentum, the uncertainty principle) and 2.1 (Stationary states). *Key exercise:* the probability current and the continuity equation, and why normalization is preserved.
- **Week 3 (Aug 9 to 12).** *Question:* why does an oscillator's energy come in equal steps, and what does that say about Planck's resonators? Baggott chapter 5, "A strangely beautiful interior" (Helgoland, 1925); Griffiths 2.2 (The infinite square well), 2.3 (The harmonic oscillator, two sessions: algebraic, then analytic). *Key exercises:* the ladder-operator spectrum ħω(n + ½), and the level spacing of an electron in a 1 nm box against kT.
- **Week 4 (Aug 16 to 19).** *Question:* how does a particle get through a barrier it classically can't cross? Baggott chapter 9, "All this damned quantum jumping" (Copenhagen, 1926); Griffiths 2.4 (The free particle), 2.5 (The delta-function potential), 2.6 (The finite square well), and a problem session. *Key exercise:* the delta barrier's transmission probability, which closes the binomial shot-noise loop from Unit 4. A trap's random telegraph signal is quantum jumping you can see on an oscilloscope.
- **Week 5 (Aug 23 to 26).** *Question:* what is a measurement, mathematically, and what is left over for interpretation? Baggott chapter 11, "The 'Kopenhagener geist'" (Copenhagen, 1927), and chapter 12, "There is no quantum world" (Lake Como, 1927); Griffiths 3.1 and 3.2 (Hilbert space, observables), 3.3 (Eigenfunctions of a Hermitian operator), 3.4 (Generalized statistical interpretation), 3.5 and 3.6 (The uncertainty principle, Dirac notation). *Key exercise:* the generalized uncertainty principle from the Cauchy–Schwarz inequality, and its time–energy version.
- **Week 6 (Aug 30 to Sep 2).** *Question:* why does hydrogen have exactly the lines Bohr predicted, and what is angular momentum when it's quantized? Baggott chapter 7, "A late erotic outburst" (Swiss Alps, Christmas 1925), on Schrödinger solving hydrogen; Griffiths 4.1 (The Schrödinger equation in spherical coordinates), 4.2 (The hydrogen atom, two sessions), 4.3 (Angular momentum). *Key exercise:* the hydrogen energy levels and the Rydberg constant from fundamental constants.
- **Week 7 (Sep 6 to 9).** *Question:* why don't all of an atom's electrons fall into the lowest state? Baggott chapter 6, "The self-rotating electron" (Leiden, 1925); Griffiths 4.4 (Spin, two sessions), 5.1 (Two-particle systems), 5.2 (Atoms). *Key exercise:* the Pauli principle from antisymmetry, and how it builds the periodic table's first rows.
- **Week 8 (Sep 13 to 16).** *Question:* why do some solids conduct and others insulate? Baggott has no chapter on solids, so this week's history note does the job: Sommerfeld's Fermi-gas metal (1927 and 1928), Bloch's electrons in a periodic lattice (1928) and Wilson's band theory of semiconductors (1931). Griffiths 5.3 (Solids: the free electron gas, then band structure, two sessions) and 5.4 (Quantum statistical mechanics, set against Reif chapter 9). *Key exercise:* the Kronig–Penney bands for a lattice of delta functions, and where the gaps open.

**Office hour (Sun Sep 19): review.** A cumulative quiz on the unit so far.

- **Week 9 (Sep 20 to 23).** *Question:* how does a diode rectify, and where do tunneling and kT/q show up in a real device? Griffiths 8.1 and 8.2 (WKB: the classical region, tunneling), the diode capstone (two sessions), and the written retelling. *Key exercises:* τ ∝ e^{2κx} for a trap in an oxide (closing McWhorter's loop from Unit 4); then, from 5.3, 5.4 and Reif chapter 9, the built-in voltage of a p–n junction as equal Fermi levels and the exponential I–V curve from the Boltzmann tail. *History:* Gamow's alpha decay and Fowler and Nordheim's field emission (both 1928), Shockley's junction diode theory (1949), Esaki's tunnel diode (1957).

**Office hour (Sun Sep 26): the oral.** You retell the quantum story, Baggott's history with Griffiths' derivations, from Planck to the diode. Unit 5 counts as owned when you can derive the oscillator's spectrum, a barrier's transmission, hydrogen's levels and a band gap from a blank page, and say who was stuck on each puzzle and why.

## Unit 6: Later topics (from Sep 27, 2027)

Planned roughly; I'll write each out when Unit 5 is nearly done.

- **Semiconductors and the transistor:** doping, the p–n junction in full, the bipolar and MOS transistors, and why kT/q is everywhere in circuits. Your books stop at the diode, so this needs one more book on device physics, and a circuit-analysis source for small-signal models. I'll pick both near the time.
- **Two-level systems and the atomic clock (optional):** Griffiths QM 9.1 to 9.3 and 4.4, ending at atomic frequency standards, GNSS satellite clocks and the Allan variance again. Fermi's golden rule has no section title of its own in your edition, so I'll find its page then.
- **Entropy, information and the cost of computing (optional):** Maxwell's demon, Szilard's engine and Landauer's kT·ln 2, set against the ½CV² a CMOS gate actually spends per switch. Fermi chapters III to V and Reif chapters 3 and 6.

## Optional tangent readings

These are optional. I'll offer one at an office hour only when you've finished that week's four sessions.

- J. C. Maxwell, "A Dynamical Theory of the Electromagnetic Field", Philosophical Transactions of the Royal Society 155, 459 (1865). During Unit 3, after week 8.
- A. Einstein, "On the Electrodynamics of Moving Bodies", Annalen der Physik 17, 891 (1905). After Unit 3, week 14.
- J. B. Johnson, "Thermal Agitation of Electricity in Conductors", Physical Review 32, 97 (1928), and H. Nyquist, "Thermal Agitation of Electric Charge in Conductors", Physical Review 32, 110 (1928). Read the pair together after Unit 4's noise week 1.
- A. Einstein, the 1905 Brownian motion paper in Annalen der Physik. After noise week 1.
- H. B. Callen and T. A. Welton, "Irreversibility and Generalized Noise", Physical Review 83, 34 (1951). After noise week 2.
- W. Schottky, "Über spontane Stromschwankungen in verschiedenen Elektrizitätsleitern", Annalen der Physik (1918), the shot-noise paper, in German, and S. O. Rice, "Mathematical Analysis of Random Noise", Bell System Technical Journal (1944 and 1945). After noise week 3.
- A. L. McWhorter, "1/f Noise and Germanium Surface Properties", in Semiconductor Surface Physics (1957); P. Dutta and P. M. Horn, "Low-Frequency Fluctuations in Solids: 1/f Noise", Reviews of Modern Physics 53, 497 (1981); and D. W. Allan, "Statistics of Atomic Frequency Standards", Proceedings of the IEEE 54, 221 (1966). After noise week 4.
- Baggott parts 3 to 7 (chapters 13 to 40): the Bohr–Einstein debate, EPR, Bell's theorem, quantum fields and the standard model. After Unit 5, alongside Griffiths QM chapter 12 (Afterword).
