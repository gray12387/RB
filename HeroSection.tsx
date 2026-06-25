import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Play, Sparkles } from 'lucide-react';
import ChessboardGrid from '@/components/ChessboardGrid';
import CTAButton from '@/components/CTAButton';

const stats = [
  { value: '+50,000', label: 'متعلم حول العالم' },
  { value: '+1,200', label: 'درس تفاعلي' },
  { value: '4.9\u2605', label: 'تقييم المستخدمين' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!contentRef.current) return;

    const elements = contentRef.current.querySelectorAll('.hero-animate');
    gsap.from(elements, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.2,
    });
  }, { scope: sectionRef });

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-[1]">
        <img
          src="/images/hero-chess-scene.jpg"
          alt="Chess board"
          className="w-full h-full object-cover animate-ken-burns"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(5,3,1,0.7), rgba(5,3,1,0.85))',
          }}
        />
      </div>

      {/* Chessboard Grid Overlay */}
      <ChessboardGrid />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[800px] px-6 text-center"
      >
        {/* Badge */}
        <div className="hero-animate mb-6">
          <span className="inline-flex items-center gap-2 font-cairo font-medium text-sm text-accent-gold bg-[rgba(201,169,110,0.1)] border border-border-medium px-4 py-1.5 rounded-lg">
            <Sparkles size={14} />
            المدرب الذكي للشطرنج
          </span>
        </div>

        {/* Title */}
        <h1
          className="hero-animate font-cairo font-bold text-text-primary leading-[1.2] text-shadow-glow"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
        >
          تعلّم <span className="text-accent-gold">الشطرنج</span> بذكاء
          <br />
          احترف اللعبة مع مدربك AI
        </h1>

        {/* Description */}
        <p className="hero-animate font-cairo text-text-secondary leading-[1.7] max-w-[600px] mx-auto mt-6"
          style={{ fontSize: 'clamp(1rem, 1.8vw, 1.15rem)' }}>
          منصة رقعة تجمع بين قوة الذكاء الاصطناعي وعمق استراتيجيات الشطرنج. تعلم من الصفر حتى الاحتراف مع تحليل ذكي لكل حركة، دروس تفاعلية مصممة خصيصاً لمستواك، ومنافسة لاعبين من حول العالم.
        </p>

        {/* CTA Buttons */}
        <div className="hero-animate flex flex-wrap items-center justify-center gap-4 mt-8">
          <a
            href="#pricing"
            onClick={(e) => handleNav(e, '#pricing')}
          >
            <CTAButton>ابدأ رحلتك مجاناً</CTAButton>
          </a>
          <CTAButton variant="secondary" icon={<Play size={16} />}>
            شاهد كيف تعمل
          </CTAButton>
        </div>

        {/* Stats */}
        <div className="hero-animate flex flex-wrap items-center justify-center gap-6 md:gap-12 mt-12">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center gap-6 md:gap-12">
              <div className="text-center">
                <div
                  className="font-cairo font-bold text-accent-gold"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
                >
                  {stat.value}
                </div>
                <div className="font-cairo text-sm text-text-muted mt-1">
                  {stat.label}
                </div>
              </div>
              {index < stats.length - 1 && (
                <div className="hidden sm:block w-px h-10 bg-border-subtle" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
