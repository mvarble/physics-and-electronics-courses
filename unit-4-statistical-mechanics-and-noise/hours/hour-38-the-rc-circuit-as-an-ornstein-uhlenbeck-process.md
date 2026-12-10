# Unit 4, Hour 38: The RC circuit as an Ornstein–Uhlenbeck process

This is Hour 38 of Unit 4, Statistical mechanics and noise, and the third of the four reading hours of Part 8, Fluctuation–dissipation, which takes Hours 36 to 39 and closes with a review in Hour 40. The unit is read in Reif, *Fundamentals of Statistical and Thermal Physics* (McGraw-Hill 1965, reprinted by Waveland 2009), which is cited by chapter number and section title because its section numbers couldn't be checked against a reliable source. The unit builds up to the [noise lecture](../noise-lecture.md): Parts 1 to 6 are statistical mechanics proper, and Parts 7 to 11 rebuild the lecture from what you then know. The lecture's quantum pieces, the transmission probabilities and the tunneling times, are taken as given here and derived in Unit 5.

The previous hour is [Hour 37: Two derivations of Nyquist's theorem](hour-37-two-derivations-of-nyquists-theorem.md), and the next is [Hour 39: Only dissipation makes noise](hour-39-only-dissipation-makes-noise.md).

## The question

Why does only dissipation make noise, and what is an RC circuit as a random process?

## The reading

This hour has no reading.

**Problem (the RC circuit as an Ornstein–Uhlenbeck process).** A resistor $R$ in parallel with a capacitor $C$ is modelled by its Norton equivalent, a noiseless $R$ in parallel with a white current source of one-sided density $4kT/R$.

1. Write $C \, \mathrm{d}V = -(V/R) \, \mathrm{d}t + \sqrt{2kT/R} \, \mathrm{d}W$, and check that the noise strength matches $4kT/R$ in your conventions.
2. Find the one-sided spectrum of $V$, show that it is Lorentzian with corner frequency $1/(2\pi RC)$, and integrate it to get $\operatorname{Var} V = kT/C$, in which $R$ cancels.
3. Use Unit 2's quasi-potential to show that the stationary density is proportional to $e^{-CV^2/(2kT)}$, the Boltzmann factor for the capacitor's energy.
4. Show that $\operatorname{Var}(V(t + \Delta t) - V(t)) = (2kT/C)(1 - e^{-\Delta t/RC})$ in the stationary state, so that it tends to $0$ as $\Delta t/RC \to 0$. This is why correlated double sampling, which subtracts a reset sample from a signal sample taken shortly after, removes $kT/C$ noise.

## Where your work goes

Your notes for this hour go in [`work/unit-4-statistical-mechanics-and-noise/notes/`](../../work/unit-4-statistical-mechanics-and-noise/notes/), in a file named by the hour and topic, such as `hour-38-the-rc-circuit-as-an-ornstein-uhlenbeck-process.md`, and your write-up of its exercises goes in `work/unit-4-statistical-mechanics-and-noise/answers/hour-38.md`. Neither file appears on the site.
