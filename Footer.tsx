import { Twitter, Instagram, Youtube } from 'lucide-react';

const quickLinks = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'المميزات', href: '#features' },
  { label: 'الدروس', href: '#how-it-works' },
  { label: 'الأسعار', href: '#pricing' },
  { label: 'المتعلمون', href: '#testimonials' },
];

const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  return (
    <footer className="bg-bg-surface border-t border-border-subtle">
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Logo & Description */}
          <div>
            <div className="flex items-center gap-1.5 mb-3">
              <span className="text-text-muted text-lg">&#9822;</span>
              <span className="font-cairo font-bold text-2xl text-accent-gold">رقعة</span>
            </div>
            <p className="font-cairo text-sm text-text-secondary leading-relaxed mb-6">
              منصة تعليم الشطرنج بالذكاء الاصطناعي. تعلم من الصفر حتى الاحتراف مع مدربك الشخصي.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-text-muted hover:text-accent-gold transition-colors duration-200">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-text-muted hover:text-accent-gold transition-colors duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-text-muted hover:text-accent-gold transition-colors duration-200">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-cairo font-semibold text-text-primary mb-4">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="font-cairo text-sm text-text-secondary hover:text-accent-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-cairo font-semibold text-text-primary mb-4">تواصل معنا</h4>
            <p className="font-cairo text-sm text-text-secondary mb-2">
              البريد الإلكتروني:
            </p>
            <a
              href="mailto:info@ruqaa.com"
              className="font-cairo text-sm text-accent-gold hover:text-accent-gold-light transition-colors duration-200"
            >
              info@ruqaa.com
            </a>
            <p className="font-cairo text-sm text-text-muted mt-6">
              &copy; 2025 منصة رقعة. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
