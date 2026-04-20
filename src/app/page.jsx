"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SplitText from "./SplitText";
import Link from "next/link";
import Services from "./servisec/page";
import Projects from "./Projects/page";
import About from "./about/page";
import Contact from "./contact/page";
import { FaFacebook } from "react-icons/fa";
import { BsWhatsapp } from "react-icons/bs";
import Proj from "./proj/page";
import Photo from "./photo/page";

export default function Home() {
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };

  return (
    <main>
      <section className="relative min-h-screen w-full">

        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="/c3467105-dd7c-4295-bf54-9438e70a9ee5.png"
            alt="construction"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 sm:px-6 md:px-10 text-white">
<motion.div
  initial={{ opacity: 0, x: "30%" }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1.8, ease: "easeOut" }}
  whileHover={{ scale: 1.04 }}
  className="mb-4 w-56 sm:w-64 md:w-72 lg:w-80 xl:w-96"
>
  <Image
    src="/Picsart_26-04-20_23-02-09-955.png"
    alt="Company Logo"
    width={300}
    height={300}
    className="w-full h-auto object-contain drop-shadow-xl"
  />
</motion.div>    {/* Arabic Title */}
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-snug">
         شركة الفريدة للمقاولات والتطوير العقاري
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 max-w-[90%] sm:max-w-xl leading-relaxed">
            خبرة في التشطيب والبناء وتطوير العقارات بأعلى جودة وأفضل سعر
          </p>

          {/* English Subtitle */}
          <SplitText
            text="Managed by Eng. Hesham Ismail Bazina & Eng abdelfattah
            "
            className="text-sm sm:text-base md:text-lg text-yellow-400 mb-8"
            delay={40}
            duration={1}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 20 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            onLetterAnimationComplete={handleAnimationComplete}
            showCallback
          />

          {/* Button */}
  <div className="flex  gap-5">
 <div className="flex flex-col flex-row gap-4 justify-center items-center">

  <Link
    href="https://api.whatsapp.com/send?phone=201095969990"
    target="_blank"
    className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black 
               px-6 py-2 sm:px-8 sm:py-3 
               text-sm sm:text-base 
               rounded-lg font-semibold transition"
  >
    <BsWhatsapp className="text-lg" />
    م/ عبد الفتاح العبه
  </Link>

  <Link
    href="https://api.whatsapp.com/send?phone=201044845845"
    target="_blank"
    className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black 
               px-6 py-2 sm:px-8 sm:py-3 
               text-sm sm:text-base 
               rounded-lg font-semibold transition"
  >
    <BsWhatsapp className="text-lg" />
    م/ هشام بازينه
  </Link>

</div>
          


  </div>
     <Link
  href="https://www.facebook.com/share/1KQ6vivLof/"
  target="_blank"
  className="bg-yellow-500 hover:bg-yellow-600 text-black 
             px-6 py-2 sm:px-8 sm:py-3 
             text-sm sm:text-base 
             rounded-lg font-semibold transition m-9
             flex items-center gap-2 justify-center"
>
  <FaFacebook className="text-lg" />
  <span>Facebook</span>
</Link>

        </div>

      </section>
      <Services/>
      <Projects/>
      <Proj/>
     <Photo />
      <About/>
      <Contact/>
    </main>
  );
}