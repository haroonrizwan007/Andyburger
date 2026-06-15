import React from 'react';
import { useMotionValue, useSpring, useTransform, motion } from 'motion/react';
import { ArrowRight, Flame, Beef, Leaf } from 'lucide-react';

// Custom brand icons since they are removed from newer lucide-react versions
const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Twitter = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Facebook = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Youtube = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
  </svg>
);

function App() {
  // Mouse coordinates tracking for premium spring-based parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring configuration for physical, non-linear smooth response
  const springConfig = { stiffness: 100, damping: 30 };

  // Deriving movement values for background parallax images (moving between -30px and 30px)
  const moveX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-30, 30]), springConfig);
  const moveY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-30, 30]), springConfig);

  // Track mouse movement relative to the container center
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const { clientWidth, clientHeight } = event.currentTarget;
    const x = (event.clientX / clientWidth) - 0.5;
    const y = (event.clientY / clientHeight) - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-black selection:bg-burger-yellow selection:text-black font-sans relative"
    >
      {/* SECTION 1: HÉROE CON VIDEO DE FONDO */}
      <section className="h-screen w-full snap-start relative overflow-hidden flex flex-col justify-between z-10">
        {/* Full-screen video background without opacity overlays to preserve full colors */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 h-full w-full object-cover z-0"
        >
          <source src="/herob-.mp4" type="video/mp4" />
          <source src="https://andreswebm.com/webs-ejemplo/burger/herob-.mp4" type="video/mp4" />
        </video>

        {/* Top Header Row */}
        <div className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-10">
          <motion.h1 
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="font-poppins font-black text-4xl text-white drop-shadow-[0_4px_15px_rgba(0,0,0,0.8)] md:text-5xl"
          >
            Andyburger
          </motion.h1>
          <div className="text-white/80 font-poppins text-sm tracking-widest hidden md:block uppercase">
            Est. 2024 / Premium Quality
          </div>
        </div>

        {/* Hero Central Content */}
        <div className="w-full max-w-7xl mx-auto px-6 flex flex-col items-start justify-center flex-grow z-10 text-left -mt-10">
          {/* Volcanic glowing, distressed texts */}
          <div className="flex flex-col mb-4">
            <h2 className="burger-textured text-[55px] font-black leading-[0.75] md:text-[110px]">
              LA MÁS
            </h2>
            <h2 className="burger-textured text-[55px] font-black leading-[0.75] md:text-[110px]">
              BRUTAL
            </h2>
          </div>

          {/* Angled badge */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0, rotate: -3 }}
            whileInView={{ scale: 1, opacity: 1, rotate: -2 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "backOut" }}
            viewport={{ once: true }}
            className="bg-white text-black font-poppins font-black tracking-tighter px-5 py-2 text-sm md:text-lg rounded-sm shadow-xl mb-8 uppercase select-none inline-block"
          >
            DOBLE CARNE. QUESO INFINITO.
          </motion.div>

          {/* CTA Button with continuous hover sliding arrow */}
          <motion.button 
            whileHover="hover"
            className="group flex items-center gap-3 bg-gradient-to-r from-burger-orange to-burger-yellow text-black font-poppins font-bold tracking-widest px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(242,125,38,0.4)] hover:shadow-[0_0_30px_rgba(255,194,34,0.6)] cursor-pointer select-none text-xs md:text-sm"
          >
            <span>EXPLORAR MENÚ</span>
            <motion.span
              variants={{
                hover: { x: [0, 8, 0], transition: { repeat: Infinity, duration: 1, ease: "easeInOut" } }
              }}
            >
              <ArrowRight className="w-5 h-5 text-black" />
            </motion.span>
          </motion.button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none">
          <span className="text-white/60 text-[10px] tracking-[0.3em] mb-2 font-poppins uppercase">Scroll</span>
          <div className="w-[2px] h-12 bg-gradient-to-b from-burger-yellow to-transparent relative overflow-hidden">
            <motion.div
              animate={{ y: [0, 48, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-white"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: EXPLOSIÓN DE SABOR */}
      <section className="h-screen w-full snap-start relative overflow-hidden flex flex-col justify-between z-10">
        {/* Parallax Background Image with scale 1.1 */}
        <motion.img 
          src="/1.png"
          alt="Explosión de sabor"
          style={{ x: moveX, y: moveY, scale: 1.1 }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0"
        />
        {/* Subtle lateral gradient overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent z-1 pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-10">
          <span className="text-burger-orange font-poppins font-black text-sm tracking-widest">02 / SABOR</span>
        </div>

        {/* Main content */}
        <div className="w-full max-w-7xl mx-auto px-6 flex flex-col items-start justify-center flex-grow z-10 text-left max-w-2xl">
          <motion.h3 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="font-poppins font-black italic text-5xl md:text-8xl leading-[0.9] text-white uppercase mb-6"
          >
            FUEGO EN <br />
            <span className="text-burger-yellow">TU BOCA</span>
          </motion.h3>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="font-poppins font-bold text-lg md:text-xl text-white/90 mb-8 max-w-lg leading-relaxed"
          >
            Receta volcánica con chiles ahumados, carne de pastoreo y nuestra salsa secreta "Hellfire".
          </motion.p>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="border-2 border-white/40 bg-white/5 backdrop-blur-md text-white font-poppins font-bold tracking-widest px-8 py-4 rounded-full transition-all duration-300 hover:bg-burger-yellow hover:text-black hover:border-burger-yellow hover:shadow-[0_0_25px_rgba(255,194,34,0.4)] cursor-pointer select-none text-xs md:text-sm"
          >
            PROBAR AHORA
          </motion.button>
        </div>

        <div className="py-6 z-10" />
      </section>

      {/* SECTION 3: CALIDAD PREMIUM */}
      <section className="h-screen w-full snap-start relative overflow-hidden flex flex-col justify-between z-10">
        {/* Parallax Background Image */}
        <motion.img 
          src="/2.png"
          alt="Calidad Premium"
          style={{ x: moveX, y: moveY, scale: 1.1 }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0"
        />
        {/* Subtle bottom-up and lateral gradient overlay for card readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-1 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent z-1 pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-10">
          <span className="text-burger-orange font-poppins font-black text-sm tracking-widest">03 / PREMIUM</span>
        </div>

        {/* Content */}
        <div className="w-full max-w-7xl mx-auto px-6 flex flex-col items-start justify-center flex-grow z-10 text-left">
          {/* Materia Prima Badge */}
          <motion.span 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-burger-orange text-white font-poppins font-black text-2xs md:text-xs tracking-[0.3em] px-4 py-1.5 rounded-full mb-4 uppercase inline-block select-none"
          >
            MATERIA PRIMA ARROLLADORA
          </motion.span>

          {/* Heading */}
          <motion.h3 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="font-poppins font-black text-5xl md:text-8xl leading-[0.9] text-white uppercase mb-12"
          >
            CALIDAD <br />
            <span className="text-burger-yellow">PREMIUM</span>
          </motion.h3>

          {/* Grid of 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            {/* Card 1 */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="group p-8 rounded-[2rem] bg-black/40 backdrop-blur-xl border border-white/10 flex flex-col gap-4 text-left cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:bg-burger-yellow hover:border-burger-yellow"
            >
              <div className="w-12 h-12 rounded-full bg-burger-orange/10 group-hover:bg-black/10 flex items-center justify-center text-burger-yellow group-hover:text-black transition-colors duration-300">
                <Beef className="w-6 h-6" />
              </div>
              <h4 className="font-poppins font-black text-xl text-white group-hover:text-black transition-colors duration-300 uppercase">
                CARNE SELECCIONADA
              </h4>
              <p className="font-poppins font-semibold text-white/70 group-hover:text-black/80 transition-colors duration-300 text-sm leading-relaxed">
                Cortes con 100% grasa natural.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="group p-8 rounded-[2rem] bg-black/40 backdrop-blur-xl border border-white/10 flex flex-col gap-4 text-left cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:bg-burger-yellow hover:border-burger-yellow"
            >
              <div className="w-12 h-12 rounded-full bg-burger-orange/10 group-hover:bg-black/10 flex items-center justify-center text-burger-yellow group-hover:text-black transition-colors duration-300">
                <Leaf className="w-6 h-6" />
              </div>
              <h4 className="font-poppins font-black text-xl text-white group-hover:text-black transition-colors duration-300 uppercase">
                HUERTO LOCAL
              </h4>
              <p className="font-poppins font-semibold text-white/70 group-hover:text-black/80 transition-colors duration-300 text-sm leading-relaxed">
                Vegetales frescos cada mañana.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="group p-8 rounded-[2rem] bg-black/40 backdrop-blur-xl border border-white/10 flex flex-col gap-4 text-left cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:bg-burger-yellow hover:border-burger-yellow"
            >
              <div className="w-12 h-12 rounded-full bg-burger-orange/10 group-hover:bg-black/10 flex items-center justify-center text-burger-yellow group-hover:text-black transition-colors duration-300">
                <Flame className="w-6 h-6" />
              </div>
              <h4 className="font-poppins font-black text-xl text-white group-hover:text-black transition-colors duration-300 uppercase">
                PARRILLA REAL
              </h4>
              <p className="font-poppins font-semibold text-white/70 group-hover:text-black/80 transition-colors duration-300 text-sm leading-relaxed">
                Mezquite y carbón vegetal.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="py-6 z-10" />
      </section>

      {/* SECTION 4: MÁXIMA EXPERIENCIA */}
      <section className="h-screen w-full snap-start relative overflow-hidden flex flex-col justify-between z-10">
        {/* Parallax Background Image */}
        <motion.img 
          src="/3.png"
          alt="Triple Placer"
          style={{ x: moveX, y: moveY, scale: 1.1 }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0"
        />
        {/* Cinematic dark overlay for text contrast at the bottom half */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-1 pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-10">
          <span className="text-burger-orange font-poppins font-black text-sm tracking-widest">04 / EXPERIENCIA</span>
        </div>

        {/* Content - flexbox aligned at bottom with pb-36 md:pb-48 for cinematic spacing */}
        <div className="w-full max-w-7xl mx-auto px-6 flex flex-col items-start justify-end flex-grow z-10 text-left pb-36 md:pb-48">
          <motion.h3 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="font-poppins font-black italic text-5xl md:text-[140px] leading-[0.8] text-white drop-shadow-2xl uppercase mb-4"
          >
            TRIPLE <br />
            <span className="text-burger-yellow">PLACER</span>
          </motion.h3>

          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="font-poppins font-bold text-base md:text-lg text-white/90 max-w-xl mb-8 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
          >
            No es solo una hamburguesa, es un monumento al sabor. Tres niveles de carne angus premium y queso fundido.
          </motion.p>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="bg-burger-orange text-white font-poppins font-bold tracking-widest px-8 py-4 rounded-full transition-all duration-300 hover:bg-burger-yellow hover:text-black hover:shadow-[0_0_25px_rgba(255,194,34,0.5)] cursor-pointer select-none text-xs md:text-sm"
          >
            RESERVAR MESA
          </motion.button>
        </div>
      </section>

      {/* SECTION 5: MENÚ COMPLETO DESTACADO */}
      <section className="h-screen w-full snap-start relative overflow-hidden flex flex-col justify-between z-10 bg-black">
        {/* Full color textured background with light overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/4.png"
            alt="Menú fondo"
            className="w-full h-full object-cover pointer-events-none opacity-90"
          />
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        </div>

        {/* Section Header */}
        <div className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-10">
          <span className="text-burger-orange font-poppins font-black text-sm tracking-widest">05 / CARTA</span>
        </div>

        {/* Menu Columns Grid (1 Column mobile, 3 Columns desktop) */}
        <div className="w-full max-w-7xl mx-auto px-6 flex-grow flex flex-col justify-center z-10 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center bg-black/60 backdrop-blur-md p-6 md:p-10 rounded-[2.5rem] border border-white/5 shadow-2xl">
            
            {/* Columna Izquierda: Burger */}
            <div className="flex flex-col gap-6 text-left">
              <h3 className="font-poppins italic font-black text-3xl md:text-4xl text-burger-orange uppercase tracking-wider">
                Burger
              </h3>
              <div className="flex flex-col gap-4">
                {/* Burger Item 1 */}
                <div className="group/item cursor-pointer flex flex-col gap-1 border-b border-white/10 pb-3">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-white group-hover/item:text-burger-yellow transition-colors duration-300 font-poppins font-black text-base md:text-lg uppercase">
                      Vikingo King
                    </h4>
                    <span className="text-burger-yellow font-poppins font-black text-base">$12</span>
                  </div>
                  <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                    Doble carne, queso cheddar, cebolla crispy y salsa vikinga.
                  </p>
                </div>
                {/* Burger Item 2 */}
                <div className="group/item cursor-pointer flex flex-col gap-1 border-b border-white/10 pb-3">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-white group-hover/item:text-burger-yellow transition-colors duration-300 font-poppins font-black text-base md:text-lg uppercase">
                      Vulcano Flame
                    </h4>
                    <span className="text-burger-yellow font-poppins font-black text-base">$14</span>
                  </div>
                  <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                    Smash burger, jalapeños, queso pepper jack y salsa sriracha.
                  </p>
                </div>
                {/* Burger Item 3 */}
                <div className="group/item cursor-pointer flex flex-col gap-1 border-b border-white/10 pb-3">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-white group-hover/item:text-burger-yellow transition-colors duration-300 font-poppins font-black text-base md:text-lg uppercase">
                      Smoke House
                    </h4>
                    <span className="text-burger-yellow font-poppins font-black text-base">$13</span>
                  </div>
                  <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                    Bacon ahumado, aros de cebolla, salsa BBQ artesanal y provolone.
                  </p>
                </div>
                {/* Burger Item 4 */}
                <div className="group/item cursor-pointer flex flex-col gap-1 border-b border-white/10 pb-3">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-white group-hover/item:text-burger-yellow transition-colors duration-300 font-poppins font-black text-base md:text-lg uppercase">
                      Truffle Gold
                    </h4>
                    <span className="text-burger-yellow font-poppins font-black text-base">$16</span>
                  </div>
                  <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                    Mayonesa de trufa, champiñones salteados y suizo fundido.
                  </p>
                </div>
              </div>
            </div>

            {/* Columna Central: Taste BRUTAL */}
            <div className="relative flex flex-col items-center justify-center py-8 lg:py-0 select-none">
              <span className="font-script text-burger-orange text-5xl md:text-7xl absolute top-0 lg:-top-6 rotate-[-6deg] z-20 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
                Taste
              </span>
              <h2 className="burger-textured text-7xl md:text-[130px] lg:text-[140px] font-black tracking-tighter z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,1)]">
                BRUTAL
              </h2>
            </div>

            {/* Columna Derecha: Extra Patty */}
            <div className="flex flex-col gap-6 text-right lg:pl-4">
              <h3 className="font-poppins italic font-black text-3xl md:text-4xl text-burger-orange uppercase tracking-wider">
                Extra Patty
              </h3>
              <div className="flex flex-col gap-4">
                {/* Extra Item 1 */}
                <div className="group/item cursor-pointer flex flex-col gap-1 border-b border-white/10 pb-3 text-right">
                  <div className="flex justify-between items-baseline flex-row-reverse">
                    <h4 className="text-white group-hover/item:text-burger-yellow transition-colors duration-300 font-poppins font-black text-base md:text-lg uppercase">
                      The Kraken
                    </h4>
                    <span className="text-burger-yellow font-poppins font-black text-base">$15</span>
                  </div>
                  <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                    Triple piso de carne, Bacon ahumado y extra de salsa Bourbon.
                  </p>
                </div>
                {/* Extra Item 2 */}
                <div className="group/item cursor-pointer flex flex-col gap-1 border-b border-white/10 pb-3 text-right">
                  <div className="flex justify-between items-baseline flex-row-reverse">
                    <h4 className="text-white group-hover/item:text-burger-yellow transition-colors duration-300 font-poppins font-black text-base md:text-lg uppercase">
                      Mega Monster
                    </h4>
                    <span className="text-burger-yellow font-poppins font-black text-base">$18</span>
                  </div>
                  <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                    Cuatro carnes, doble cheddar, huevo frito y aderezo especial.
                  </p>
                </div>
                {/* Extra Item 3 */}
                <div className="group/item cursor-pointer flex flex-col gap-1 border-b border-white/10 pb-3 text-right">
                  <div className="flex justify-between items-baseline flex-row-reverse">
                    <h4 className="text-white group-hover/item:text-burger-yellow transition-colors duration-300 font-poppins font-black text-base md:text-lg uppercase">
                      Cheesy Bomb
                    </h4>
                    <span className="text-burger-yellow font-poppins font-black text-base">$14</span>
                  </div>
                  <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                    Inyección de queso cheddar caliente en pan brioche artesanal.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Insignia Giratoria inferior */}
          <div className="flex justify-center mt-6 z-10">
            <motion.div 
              animate={{ rotate: [2, 5, 2] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="bg-burger-yellow text-black px-6 py-2 rotate-2 font-poppins font-black text-xs md:text-sm uppercase tracking-wider shadow-lg rounded-sm select-none border border-black/10"
            >
              Unique Taste / & Elegant
            </motion.div>
          </div>
        </div>

        {/* Bloque Footer de la Sección */}
        <div className="w-full border-t border-white/10 bg-black/60 backdrop-blur-md py-6 z-10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Left side: Social follow */}
            <div className="flex flex-col md:flex-row items-center gap-4">
              <span className="text-white/80 font-poppins font-bold text-xs uppercase tracking-widest">
                Sigue la ruta del fuego
              </span>
              <div className="flex gap-4">
                <a href="#" className="text-white hover:text-burger-yellow transition-colors duration-300">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-white hover:text-burger-yellow transition-colors duration-300">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-white hover:text-burger-yellow transition-colors duration-300">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-white hover:text-burger-yellow transition-colors duration-300">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Right side: Delivery */}
            <div className="text-center md:text-right">
              <span className="text-white/60 text-xs font-poppins uppercase tracking-wider block">
                Delivery Order:
              </span>
              <span className="text-burger-yellow font-poppins font-black text-2xl md:text-3xl tracking-tight">
                222-222-2222
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FOOTER CINEMÁTICO INTEGRAL */}
      <footer className="h-[50vh] min-h-[400px] w-full snap-start relative bg-black border-t border-white/10 z-10 flex flex-col justify-between py-12">
        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Identity */}
          <div className="text-left">
            <h2 className="font-poppins font-black text-3xl text-white tracking-widest mb-2">
              BURGXR
            </h2>
            <p className="font-sans text-sm text-white/50">
              Sabor Salvaje desde 2024
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 md:justify-center text-left md:text-center">
            <a href="#" className="font-poppins font-black text-sm uppercase tracking-widest text-white/60 hover:text-burger-yellow transition-all duration-300">
              Instagram
            </a>
            <a href="#" className="font-poppins font-black text-sm uppercase tracking-widest text-white/60 hover:text-burger-yellow transition-all duration-300">
              TikTok
            </a>
            <a href="#" className="font-poppins font-black text-sm uppercase tracking-widest text-white/60 hover:text-burger-yellow transition-all duration-300">
              Twitter
            </a>
          </div>

          {/* Opening hours or extra info */}
          <div className="text-left md:text-right">
            <h4 className="font-poppins font-black text-white text-xs uppercase tracking-widest mb-2">Horario</h4>
            <p className="text-white/50 text-sm">Lun - Dom: 12:00 PM - 12:00 AM</p>
            <p className="text-white/50 text-sm mt-1">Av. del Fuego 666, Volcán Sabor</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs font-bold text-white/40 tracking-wider uppercase">
            © 2026 develper by Haroon
          </p>
          <div className="flex gap-6 text-xs text-white/40 font-bold uppercase tracking-wider">
            <a href="#" className="hover:text-burger-yellow transition-colors">Términos</a>
            <a href="#" className="hover:text-burger-yellow transition-colors">Privacidad</a>
          </div>
        </div>
      </footer>

      {/* SVG FILTROS PARA EFECTO DESGASTADO DE FUEGO */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="rough-edges">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
        </filter>
      </svg>
    </div>
  );
}

export default App;
