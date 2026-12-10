# Unit 2, Hour 18: Poisson brackets

This is Hour 18 of Unit 2, Classical mechanics, and the third of the four reading hours of Part 4, Hamilton's equations, which takes Hours 16 to 19 and closes with a review in Hour 20. The unit is read in Landau and Lifshitz, *Mechanics*, 3rd edition (1976), cited below as L&L with its own § numbers. L&L is terse, so expect one or two § in an hour and expect to work every line.

The previous hour is [Hour 17: Hamilton's equations](hour-17-hamiltons-equations.md), and the next is [Hour 19: The action as a function of the coordinates](hour-19-the-action-as-a-function-of-the-coordinates.md).

## The question

What changes if position and momentum are treated as equals?

## The reading

Read L&L §42 (Poisson brackets).

**Problem (Poisson brackets).** Use the convention $\lbrace f, g \rbrace = \sum_i \left(\frac{\partial f}{\partial q_i} \frac{\partial g}{\partial p_i} - \frac{\partial f}{\partial p_i} \frac{\partial g}{\partial q_i}\right)$. L&L's bracket in §42 has the opposite sign, so translate as you read.

1. For the LC circuit with $p = \Phi$, show that $\lbrace q, \Phi \rbrace = 1$ and that Hamilton's equations are $\dot q = \lbrace q, H \rbrace$ and $\dot \Phi = \lbrace \Phi, H \rbrace$.
2. Show that $\mathrm{d}f/\mathrm{d}t = \lbrace f, H \rbrace + \partial f/\partial t$ for any function $f(q, p, t)$, so that a function with no explicit time dependence and $\lbrace f, H \rbrace = 0$ is conserved.
3. Prove Jacobi's identity and use it to show that the bracket of two conserved quantities is conserved (Poisson's theorem).

## Where your work goes

Your notes for this hour go in [`work/unit-2-classical-mechanics/notes/`](../../work/unit-2-classical-mechanics/notes/), in a file named by the hour and topic, such as `hour-18-poisson-brackets.md`, and your write-up of its exercises goes in `work/unit-2-classical-mechanics/answers/hour-18.md`. Neither file appears on the site.
