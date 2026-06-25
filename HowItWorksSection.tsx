import SectionTitle from '@/components/SectionTitle';
import ScrollReveal from '@/components/ScrollReveal';

const steps = [
  {
    number: '1',
    title: 'أنشئ حسابك',
    description: 'سجل مجاناً في أقل من دقيقة. لا حاجة لبطاقة ائتمان.',
  },
  {
    number: '2',
    title: 'حدد مستواك',
    description: 'اختبر مهاراتك في اختبار تقييم ذكي يحدد نقطة انطلاقك.',
  },
  {
    number: '3',
    title: 'ابدأ التعلم',
    description: 'احصل على خطة تعلم مخصصة وابدأ رحلتك نحو الاحتراف.',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-padding bg-bg-void">
      <div className="container-narrow">
        <ScrollReveal>
          <SectionTitle
            title="كيف تبدأ؟"
            subtitle="ثلاث خطوات فقط"
            className="mb-14"
          />
        </ScrollReveal>

        <ScrollReveal stagger={0.2}>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-0">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="text-center flex flex-col items-center max-w-[240px]">
                  {/* Circle */}
                  <div className="w-20 h-20 rounded-full border-2 border-accent-gold bg-transparent flex items-center justify-center">
                    <span className="font-cairo font-bold text-[1.8rem] text-accent-gold">
                      {step.number}
                    </span>
                  </div>
                  {/* Title */}
                  <h3 className="font-cairo font-semibold text-lg text-text-primary mt-5">
                    {step.title}
                  </h3>
                  {/* Description */}
                  <p className="font-cairo text-sm text-text-secondary leading-[1.7] mt-2">
                    {step.description}
                  </p>
                </div>

                {/* Connecting line (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div
                    className="hidden md:block w-16 h-0.5 mx-8 opacity-40"
                    style={{
                      background: 'linear-gradient(to left, #c9a96e, transparent)',
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
