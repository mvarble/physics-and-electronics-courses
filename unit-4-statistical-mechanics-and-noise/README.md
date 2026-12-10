# Unit 4: Statistical mechanics and noise

Unit 4 takes fifty-five hours: forty-four reading hours and eleven review hours.

It is read in Reif, *Fundamentals of Statistical and Thermal Physics*, plus two free readings: Beenakker and Schönenberger, "Quantum Shot Noise", and Riley, NIST SP 1065.

Its capstone is the noise lecture in [`noise-lecture.md`](noise-lecture.md), which covers Johnson–Nyquist noise and $kT/C$, fluctuation–dissipation, shot noise and full counting statistics, $1/f$ noise, and the Allan variance of my own IMU data.

The unit counts as owned when I can derive the canonical distribution, equipartition, Planck's law, $4kTR$, $kT/C$, $2qI$, the binomial Fano factor, McWhorter's $1/f$ and the Allan slopes from a blank page, and place each in its history and on a datasheet.

Parts 1 to 6 are statistical mechanics proper. They are given part by part, with one page for each part's four reading hours, and will be split into single hours at the Unit 3 oral. Parts 7 to 11 are the noise lecture, rebuilt hour by hour from what I then know. The lecture's quantum pieces (transmission probabilities and tunneling times) are taken as given here and derived in Unit 5. Reif is cited by chapter number and section title, because its section numbers couldn't be checked against a reliable source. Chapter 15 derives the Langevin equation, fluctuation–dissipation, Wiener–Khintchine and Nyquist's theorem in the language of the noise lecture.

## Hours

Each hour has its own page in [`hours/`](hours/), and the hours are numbered in the order they're meant to be taken. They come in parts, each part being four reading hours that answer one question, followed by a review hour that works like an office hour. After each review hour, its classroom section in [`classroom/`](classroom/) retells what was worked out in the discussion.

### Part 1: Counting microstates

How does counting microstates give temperature? This part takes Hours 1 to 5.

- [Hours 1–4: Counting microstates](hours/hour-01-to-04-counting-microstates.md)
- [Hour 5: Review of Part 1, Counting microstates](hours/hour-05-review-of-part-1.md)

### Part 2: Why the second law holds

Why does the second law hold, when every collision is reversible? This part takes Hours 6 to 10.

- [Hours 6–9: Why the second law holds](hours/hour-06-to-09-why-the-second-law-holds.md)
- [Hour 10: Review of Part 2, Why the second law holds](hours/hour-10-review-of-part-2.md)

### Part 3: The canonical distribution

What is the probability of a state when the system sits in a heat bath? This part takes Hours 11 to 15.

- [Hours 11–14: The canonical distribution](hours/hour-11-to-14-the-canonical-distribution.md)
- [Hour 15: Review of Part 3, The canonical distribution](hours/hour-15-review-of-part-3.md)

### Part 4: Equipartition and the noise on a capacitor

Why does every quadratic degree of freedom get $\tfrac12 kT$, and what does that make the noise on a capacitor? This part takes Hours 16 to 20.

- [Hours 16–19: Equipartition and the noise on a capacitor](hours/hour-16-to-19-equipartition-and-the-noise-on-a-capacitor.md)
- [Hour 20: Review of Part 4, Equipartition and the noise on a capacitor](hours/hour-20-review-of-part-4.md)

### Part 5: Quantum statistics and Planck

What goes wrong with equipartition at high frequency, and how did Planck fix it? This part takes Hours 21 to 25.

- [Hours 21–24: Quantum statistics and Planck](hours/hour-21-to-24-quantum-statistics-and-planck.md)
- [Hour 25: Review of Part 5, Quantum statistics and Planck](hours/hour-25-review-of-part-5.md)

### Part 6: Transport and thermionic emission

How fast do electrons move in a wire, how often do they collide, and how do they get out of a hot cathode? This part takes Hours 26 to 30.

- [Hours 26–29: Transport and thermionic emission](hours/hour-26-to-29-transport-and-thermionic-emission.md)
- [Hour 30: Review of Part 6, Transport and thermionic emission](hours/hour-30-review-of-part-6.md)

### Part 7: The resistor as a black body

How much noise does a resistor make, and why is it exactly $4kTR$? This part takes Hours 31 to 35.

- [Hour 31: Nyquist's derivation](hours/hour-31-nyquists-derivation.md)
- [Hour 32: The quantum correction and the noise floor](hours/hour-32-the-quantum-correction-and-the-noise-floor.md)
- [Hour 33: Brownian motion and Einstein's relation](hours/hour-33-brownian-motion-and-einsteins-relation.md)
- [Hour 34: Dissipation and the fluctuating force](hours/hour-34-dissipation-and-the-fluctuating-force.md)
- [Hour 35: Review of Part 7, The resistor as a black body](hours/hour-35-review-of-part-7.md)

### Part 8: Fluctuation–dissipation

Why does only dissipation make noise, and what is an RC circuit as a random process? This part takes Hours 36 to 40.

- [Hour 36: A page of conventions](hours/hour-36-a-page-of-conventions.md)
- [Hour 37: Two derivations of Nyquist's theorem](hours/hour-37-two-derivations-of-nyquists-theorem.md)
- [Hour 38: The RC circuit as an Ornstein–Uhlenbeck process](hours/hour-38-the-rc-circuit-as-an-ornstein-uhlenbeck-process.md)
- [Hour 39: Only dissipation makes noise](hours/hour-39-only-dissipation-makes-noise.md)
- [Hour 40: Review of Part 8, Fluctuation–dissipation](hours/hour-40-review-of-part-8.md)

### Part 9: Charge comes in lumps

What does the graininess of charge add to a current, and what can the counting statistics tell you about a conductor? This part takes Hours 41 to 45.

- [Hour 41: Schottky's formula](hours/hour-41-schottkys-formula.md)
- [Hour 42: Binomial shot noise](hours/hour-42-binomial-shot-noise.md)
- [Hour 43: Full counting statistics](hours/hour-43-full-counting-statistics.md)
- [Hour 44: Quantum shot noise](hours/hour-44-quantum-shot-noise.md)
- [Hour 45: Review of Part 9, Charge comes in lumps](hours/hour-45-review-of-part-9.md)

### Part 10: Long memory, and Allan's fix

Where does $1/f$ noise come from, and how do you measure a process whose variance never converges? This part takes Hours 46 to 50.

- [Hour 46: The one-third suppression](hours/hour-46-the-one-third-suppression.md)
- [Hour 47: Telegraph noise and McWhorter's $1/f$](hours/hour-47-telegraph-noise-and-mcwhorters-1-f.md)
- [Hour 48: The variance that doesn't converge](hours/hour-48-the-variance-that-doesnt-converge.md)
- [Hour 49: The Allan variance](hours/hour-49-the-allan-variance.md)
- [Hour 50: Review of Part 10, Long memory, and Allan's fix](hours/hour-50-review-of-part-10.md)

### Part 11: Your own IMU, and the retelling

Can you read your own sensor's noise physics off a plot, and tell the whole story from memory? This part takes Hours 51 to 55.

- [Hour 51: Your own Allan deviation](hours/hour-51-your-own-allan-deviation.md)
- [Hour 52: Reading the plot](hours/hour-52-reading-the-plot.md)
- [Hour 53: A review of thermal noise](hours/hour-53-a-review-of-thermal-noise.md)
- [Hour 54: The written retelling](hours/hour-54-the-written-retelling.md)
- [Hour 55: Review of Part 11, Your own IMU, and the retelling](hours/hour-55-review-of-part-11.md)
