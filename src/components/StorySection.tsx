import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pinning the section
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 1,
      });

      // Text animation
      gsap.fromTo(textRef.current, 
        { y: 50, opacity: 0 },
        { 
          y: -50, opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top center',
            end: '+=100%',
            scrub: 1,
          }
        }
      );

      // Parallax images
      imageRefs.current.forEach((img, i) => {
        if (!img) return;
        gsap.to(img, {
          y: -100 - (i * 50),
          rotation: i % 2 === 0 ? 5 : -5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="h-screen w-full bg-matte-black relative overflow-hidden flex items-center justify-center border-y border-white/5">
      {/* Background textures */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
      
      {/* Parallax Images */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img 
          ref={(el) => { imageRefs.current[0] = el; }}
          src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600&auto=format&fit=crop" 
          alt="Spices" 
          className="absolute -left-[10%] top-[20%] w-[30vw] max-w-[400px] h-auto rounded-2xl object-cover opacity-60 shadow-2xl sepia-[.3]"
        />
        <img 
          ref={(el) => { imageRefs.current[1] = el; }}
          src="https://images.unsplash.com/photo-1615486171448-4fb65920a068?q=80&w=600&auto=format&fit=crop" 
          alt="Preparation" 
          className="absolute right-[5%] top-[10%] w-[25vw] max-w-[300px] h-auto rounded-2xl object-cover opacity-40 shadow-2xl mix-blend-luminosity"
        />
        <img 
          ref={(el) => { imageRefs.current[2] = el; }}
          src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop" 
          alt="Traditional Kitchen" 
          className="absolute right-[15%] bottom-[-10%] w-[40vw] max-w-[500px] h-[300px] rounded-2xl object-cover opacity-30 shadow-2xl"
        />
      </div>

      {/* Center Content */}
      <div ref={textRef} className="relative z-10 max-w-4xl mx-auto text-center px-6">
        <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-6 leading-tight">
          Crafted with Time. <br />
          <span className="italic text-turmeric font-light">Seasoned with Heritage.</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
          Every jar of Satyabhama Pickles tells a story of generations. From sun-drying raw mangoes on terraced roofs to hand-pounding spices in traditional stone mortars. We preserve not just food, but the soul of Andhra's culinary legacy.
        </p>
        <div className="mt-12 flex justify-center">
          <div className="w-[1px] h-24 bg-gradient-to-b from-turmeric to-transparent"></div>
        </div>
      </div>
    </section>
  );
}