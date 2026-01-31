'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8 bg-gradient-to-br from-red-500 via-red-400 to-red-600 relative overflow-hidden">
      {/* Animated background decorations */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl opacity-10"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-40 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-5"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      {/* Floating balloons from left and right */}
{[...Array(4)].map((_, i) => (
  <motion.div
    key={`left-${i}`}
    className="absolute text-2xl pointer-events-none"
    animate={{ y: [-300, 600], opacity: [0, 1, 0] }}
    transition={{
      duration: 6,
      delay: i * 0.5,
      repeat: Infinity,
      repeatDelay: 2,
      ease: "linear",
    }}
    style={{
      left: `${5 + i * 8}%`, // left side positions
      top: '-10%',
      zIndex: 0,
    }}
  >
    🎈
  </motion.div>
))}

{/* Floating balloons from left and right - continuous random */}
{[...Array(8)].map((_, i) => {
  // random left or right
  const isLeft = Math.random() > 0.5;
  // random horizontal position
  const horizontal = Math.floor(Math.random() * 30) + 5; // 5% to 35%
  // random duration for natural movement
  const duration = Math.random() * 4 + 5; // 5s to 9s

  return (
    <motion.div
      key={i}
      className="absolute text-2xl pointer-events-none"
      animate={{ y: [-100, 700], opacity: [0, 1, 0] }}
      transition={{
        duration: duration,
        delay: Math.random() * 5, // random start delay
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear",
      }}
      style={{
        left: isLeft ? `${horizontal}%` : "auto",
        right: !isLeft ? `${horizontal}%` : "auto",
        top: '-10%',
        zIndex: 0,
      }}
    >
      🎈
    </motion.div>
  );
})}



      {/* Main invitation card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-2xl w-full"
      >
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-red-500">
          {/* Card Header - Red section */}
          <motion.div
            className="bg-gradient-to-br from-red-500 via-red-400 to-red-600 px-8 py-12 text-center relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Decorative web pattern */}
            <motion.div
              className="absolute top-0 right-0 text-9xl opacity-10"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, linear: true }}
            >
              🕷️
            </motion.div>

            {/* Baby illustration */}
            <motion.div
              className="mb-6 inline-block rounded-2xl overflow-hidden shadow-lg"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Image
                src="/baby.jpg"
                alt="Spider-Man Baby - Jasim Naqvi"
                width={180}
                height={180}
                className="w-44 h-44 object-cover rounded-2xl"
                priority
              />
            </motion.div>

            {/* Main heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h1 className="text-5xl md:text-6xl font-black text-white drop-shadow-lg mb-2">
                Jasim Naqvi
              </h1>
              <p className="text-3xl font-bold text-white drop-shadow-lg flex items-center justify-center gap-2">
                is turning <span className="text-5xl ml-2">ONE</span>
              </p>
            </motion.div>
          </motion.div>

          {/* Card Body - White section */}
          <div className="px-8 md:px-12 py-12 space-y-8">
            {/* Celebratory heading */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              animate={isLoaded ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.h2
                className="text-3xl md:text-4xl font-bold text-red-600 mb-3"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                You are Cordially Invited
              </motion.h2>
              <motion.div
                className="h-1 w-32 bg-gradient-to-r from-red-500 to-blue-600 mx-auto rounded-full"
                initial={{ scaleX: 0 }}
                animate={isLoaded ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
              />
            </motion.div>

            {/* Invitation message */}
            <motion.p
              className="text-center text-gray-800 text-lg leading-relaxed"
              initial={{ opacity: 0 }}
              animate={isLoaded ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              Join us for a delightful celebration as our little hero turns ONE! Come share in the joy and cherish this precious milestone.
            </motion.p>

            {/* Event Details */}
            <motion.div
              className="space-y-6 bg-red-50 rounded-2xl p-6 border-2 border-red-200"
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
            >
              {/* Date */}
              <div className="flex items-start gap-4">
                <motion.div
                  className="text-4xl flex-shrink-0"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  📅
                </motion.div>
                <div>
                  <p className="text-sm font-semibold text-red-600 uppercase tracking-wide">Date</p>
                  <p className="text-xl font-bold text-gray-800">Sunday, 1st February 2026</p>
                </div>
              </div>

              {/* Venue */}
              <div className="flex items-start gap-4">
                <motion.div
                  className="text-4xl flex-shrink-0"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                >
                  📍
                </motion.div>
                <div>
                  <p className="text-sm font-semibold text-red-600 uppercase tracking-wide">Venue</p>
                  <p className="text-xl font-bold text-gray-800">Khayyam Kinara, Faisalabad</p>
                </div>
              </div>

              {/* Celebration */}
              <div className="flex items-start gap-4">
                <motion.div
                  className="text-4xl flex-shrink-0"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                >
                  🎂
                </motion.div>
                <div>
                  <p className="text-sm font-semibold text-red-600 uppercase tracking-wide">Event</p>
                  <p className="text-xl font-bold text-gray-800">1st Birthday Celebration</p>
                </div>
              </div>
            </motion.div>

            {/* Parents section */}
            <motion.div
              className="text-center bg-gradient-to-r from-red-50 to-blue-50 rounded-2xl p-6 border-2 border-red-200"
              initial={{ opacity: 0 }}
              animate={isLoaded ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              <p className="text-sm font-semibold text-gray-600 mb-3">With Love From</p>
              <motion.div
                className="flex justify-center items-center gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                <span className="text-2xl font-bold text-red-600">Ali Naqvi</span>
                <span className="text-gray-400">&</span>
                <span className="text-2xl font-bold text-blue-600">Saira Ali</span>
              </motion.div>
              <motion.div
                className="flex justify-center gap-3 mt-4"
                initial={{ opacity: 0 }}
                animate={isLoaded ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.3 }}
              >
                {[...Array(3)].map((_, i) => (
                  <motion.span
                    key={i}
                    className="text-3xl"
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                  >
                    ❤️
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            {/* Footer message */}
            <motion.p
              className="text-center text-gray-700 italic text-lg"
              initial={{ opacity: 0 }}
              animate={isLoaded ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              We can't wait to celebrate with you!
            </motion.p>
          </div>

          {/* Card Footer - Red accent */}
          <motion.div
            className="bg-red-500 px-8 py-4 text-center"
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <p className="text-white font-semibold flex items-center justify-center gap-2">
              <span>Made with ❤️ by Muneeb Naqvi</span>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </main>
  )
}










// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.js file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }
