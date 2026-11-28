import React, { useLayoutEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: "easeInOut" } },
};

const PageTransition = ({ children }) => {
  const reduceMotion = useReducedMotion();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);
  return (
    <motion.div 
      initial="initial" 
      animate="animate" 
      exit="exit" 
      variants={reduceMotion ? {
        initial: { opacity: 1, y: 0 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 1, y: 0 },
      } : pageVariants}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
