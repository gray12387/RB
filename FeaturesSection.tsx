import { Brain, Play, BarChart3, Swords } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import ScrollReveal from '@/components/ScrollReveal';

const features = [
  {
    image: '/images/feature-ai-coach.jpg',
    icon: Brain,
    title: 'مدرب AI شخصي',
    description:
      'تحليل ذكي لألعابك يحدد نقاط الضعف ويقترح تحسينات مخصصة لمستواك. كأنه مدرب حقيقي معك 24/7.',
  },
  {
    image: '/images/feature-lessons.jpg',
    icon: Play,
    title: 'دروس تفاعلية',
    description:
      'أكثر من 1,200 درس منظمة حسب المستوى — من الأساسيات حتى الاستراتيجيات المتقدمة. فيديوهات، تمارين، واختبارات تفاعلية.',
  },
  {
    image: '/images/feature-analysis.jpg',
    icon: BarChart3,
    title: 'تحليل متقدم',
    description:
      'تحليل لاعبين محترفين، مراجعة أخطائك، وفهم أساليب الخصوم. اطلع على تقارير مفصلة بعد كل مباراة.',
  },
  {
    image: '/images/feature-practice.jpg',
    icon: Swords,
    title: 'تدريب ومنافسة',
    description:
      'تدرب على أوضاع محددة، حل ألغاز تكتيكية، ونافس لاعبين بنفس مستواك. اصعد في التصنيفات وحقق إنجازات.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="section-padding bg-bg-surface">
      <div className="container-main">
        <ScrollReveal>
          <SectionTitle
            title="لماذا رقعة؟"
            subtitle="أدوات احترافية لتطوير مهاراتك"
            className="mb-14"
          />
        </ScrollReveal>

        <ScrollReveal stagger={0.15} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-bg-elevated border border-border-subtle rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover:border-border-medium hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-[200px] overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <Icon className="w-6 h-6 text-accent-gold mb-3" />
                  <h3 className="font-cairo font-semibold text-lg text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-cairo text-sm text-text-secondary leading-[1.7]">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
