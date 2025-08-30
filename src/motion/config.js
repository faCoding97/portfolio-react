export const springSlow = { stiffness: 40, damping: 30, mass: 0.9 };
export const springReduced = { stiffness: 200, damping: 40, mass: 1 };
export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay },
});
