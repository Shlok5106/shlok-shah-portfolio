// Swiss Precision Motion System
// Single unified easing curve: cubic-bezier(0.16, 1, 0.3, 1)

export const precisionEase = [0.16, 1, 0.3, 1];

export const precisionSpring = {
  type: "spring",
  stiffness: 350,
  damping: 30,
};

export const previewFollowerSpring = {
  type: "spring",
  stiffness: 420,
  damping: 28,
  mass: 0.6,
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (custom = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.45,
      ease: precisionEase,
      delay: custom * 0.04,
    },
  }),
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: precisionEase,
      delay: custom * 0.05,
    },
  }),
};

export const textLineReveal = {
  hidden: { opacity: 0, y: "100%", clipPath: "inset(100% 0 0 0)" },
  visible: (custom = 0) => ({
    opacity: 1,
    y: "0%",
    clipPath: "inset(0% 0 0 0)",
    transition: {
      duration: 0.7,
      ease: precisionEase,
      delay: custom * 0.07,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
};

export const drawerSlideIn = {
  hidden: { x: "100%", opacity: 0.9 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.38,
      ease: precisionEase,
    },
  },
  exit: {
    x: "100%",
    opacity: 0,
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 1, 1],
    },
  },
};

export const paletteScaleIn = {
  hidden: { opacity: 0, scale: 0.98, y: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.25,
      ease: precisionEase,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    y: -8,
    transition: {
      duration: 0.18,
      ease: [0.4, 0, 1, 1],
    },
  },
};

export const backdropFade = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.22 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.18 },
  },
};
