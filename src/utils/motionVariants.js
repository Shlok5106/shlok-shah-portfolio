// 2026 Reusable Framer Motion variants for editorial portfolio transitions

export const customEase = [0.16, 1, 0.3, 1]; // High-end editorial cubic-bezier easing

export const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: customEase,
      delay: custom * 0.07,
    },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (custom = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: customEase,
      delay: custom * 0.06,
    },
  }),
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -35 },
  visible: (custom = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: customEase,
      delay: custom * 0.07,
    },
  }),
};

export const slideInRight = {
  hidden: { opacity: 0, x: 35 },
  visible: (custom = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: customEase,
      delay: custom * 0.07,
    },
  }),
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: (custom = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: customEase,
      delay: custom * 0.07,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.03,
    },
  },
};

export const heroTextReveal = {
  hidden: { opacity: 0, y: 35, clipPath: 'inset(100% 0 0 0)' },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    clipPath: 'inset(0% 0 0 0)',
    transition: {
      duration: 0.85,
      ease: customEase,
      delay: custom * 0.09,
    },
  }),
};

export const lineDraw = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.75,
      ease: customEase,
    },
  },
};

export const clipPathReveal = {
  hidden: { clipPath: 'inset(100% 0 0 0)', opacity: 0, scale: 1.04 },
  visible: {
    clipPath: 'inset(0% 0 0 0)',
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: customEase,
    },
  },
};

export const modalScaleIn = {
  hidden: { opacity: 0, scale: 0.97, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: customEase,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 8,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1],
    },
  },
};

export const modalBackdrop = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.25,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.18,
    },
  },
};

export const projectImageReveal = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: customEase,
    },
  },
};

