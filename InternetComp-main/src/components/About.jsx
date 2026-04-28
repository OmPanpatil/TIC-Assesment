import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section className="relative w-full text-[20px] leading-[24px] md:text-[40px] md:leading-[44px] mx-auto min-h-[70vh] flex items-center justify-center overflow-hidden">

      {/* Bottom Gradient */}
      <img className='absolute bottom-[-5vh] h-[10vh] z-10 w-full' src="./imgs/whitgred.png" alt="" />

      {/* Background Image */}
      <motion.img
        initial={{ scale: 1.1, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className='absolute top-0 left-0 h-full w-full object-cover'
        src="./imgs/bg1.jpeg"
        alt=""
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="z-10 text-center max-w-[1114px] px-4"
      >
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-800"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-[#EF8F60] font-medium"
          >
            Joyzen
          </motion.span>{" "}
          replaces fragmented care with a continuous system where hormones, fertility, and long-term health are managed together. Online or in clinic, it’s the same person guiding your care. Tracking your progress.{' '}
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-gray-400"
          >
            Adjusting your treatment. Moving you forward. Joyzen connects you to the right doctor and keeps your care continuous across every step. Always accessible speak to your doctor anytime not just during appointment.
          </motion.span>
        </motion.p>
      </motion.div>
    </section>
  )
}

export default About
