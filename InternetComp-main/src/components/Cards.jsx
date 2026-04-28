import React from 'react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
}

const Cards = () => {
  return (
    <section className="relative w-full py-20 overflow-hidden">
      <img className='absolute top-0 left-0 h-full w-full object-cover' src="./imgs/bg2.jpeg" alt="" />
      <img className='absolute bottom-[-5vh] h-[10vh] z-10 w-full' src="./imgs/whitgred.png" alt="" />

      <div className="relative px-4 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Center Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#e67e52] h-[53px] w-[200px]"
        >
          <img className='h-[53px] w-[200px] object-cover' src="./imgs/logo.svg" alt="" />
        </motion.div>

        {/* Card 1 */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
          className="bg-white/60 backdrop-blur rounded-2xl min-h-[300px] flex justify-end flex-col p-6 shadow-sm"
        >
          <h3 className="text-[28px] leading-[30px] font-medium mb-2">Beyond Visits</h3>
          <p className="text-[18px] leading-[20px] text-gray-600">
            Traditional care treats moments. Joyzen manages the entire journey continuously, not occasionally.
          </p>
        </motion.div>

        {/* Card 2 */}
        <div className='h-full w-full min-h-[300px] flex items-start'>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white/60 backdrop-blur h-full md:h-[200px] rounded-2xl p-6 shadow-sm flex justify-end flex-col"
          >
            <h3 className="text-[28px] leading-[30px] font-medium mb-2">Integrated Care</h3>
            <p className="text-[18px] leading-[20px] text-gray-600">
              Doctors, lifestyle, and emotional support, working together as one system.
            </p>
          </motion.div>
        </div>

        {/* Image 1 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="min-h-[300px] rounded-2xl overflow-hidden"
        >
          <img src="./imgs/cardimg1.jpg" alt="doctor" className="w-full h-full object-cover" />
        </motion.div>

        {/* Card 3 */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
          className="min-h-[300px] rounded-2xl p-6 shadow-sm flex justify-end flex-col bg-white/40 backdrop-blur"
        >
          <h3 className="text-[28px] leading-[30px] font-medium mb-2">
            Focused on Root, Not Symptoms
          </h3>
          <p className="text-[18px] leading-[20px] text-gray-700">
            Hormones, lifestyle, fertility, long-term health, everything connected, everything managed.
          </p>
        </motion.div>

        {/* Image 2 */}
        <div className='min-h-[300px] h-full w-full flex items-end'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl w-full md:h-[200px] overflow-hidden"
          >
            <img src="./imgs/cardimg2.png" alt="consultation" className="w-full h-full object-cover" />
          </motion.div>
        </div>

        {/* Card 4 */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
          className="min-h-[300px] h-[300px] bg-[#ffffff09] rounded-2xl p-6 shadow-sm flex justify-end flex-col backdrop-blur"
        >
          <h3 className="text-[28px] leading-[30px] font-medium mb-2">Designed for Better Outcomes</h3>
          <p className="text-[18px] leading-[20px] text-gray-700">
            Not more visits. Not more confusion. Clear direction. Continuous support. Real results.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Cards
