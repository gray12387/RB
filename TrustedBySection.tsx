import ScrollReveal from '@/components/ScrollReveal';

const partners = [
  'شطرنج دوت كوم',
  'اتحاد الشطرنج العربي',
  'أكاديمية الملك سلمان',
  'FIDE Arabia',
  'دبي للشطرنج',
  'بطولة الأندية',
];

export default function TrustedBySection() {
  return (
    <section className="py-12 bg-bg-void">
      <ScrollReveal>
        <p className="font-cairo font-medium text-sm text-text-muted text-center mb-8">
          يثق بنا متعلمون من
        </p>
      </ScrollReveal>
      <ScrollReveal stagger={0.05}>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
          {partners.map((partner, index) => (
            <span
              key={index}
              className={`font-cairo font-semibold text-text-muted opacity-60 hover:opacity-100 hover:text-text-secondary transition-all duration-300 ${
                partner === 'FIDE Arabia' ? 'uppercase tracking-widest' : 'tracking-wide'
              }`}
              style={{ fontSize: 'clamp(0.75rem, 1.2vw, 1rem)' }}
            >
              {partner}
            </span>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
