'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'FoodPay',
  tagline: 'Your favorite food and seamless payments, all in one super app',
  description:
    'Revolutionizing the way you order food and make payments with cutting-edge technology and seamless user experience.',

  // Company section
  companyTitle: 'Company',
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],

  // Legal section
  legalTitle: 'Legal',
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],

  // Social section
  socialTitle: 'Follow Us',
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { platform: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { platform: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  ],

  // Contact info
  contactTitle: 'Get in Touch',
  contactInfo: [
    { type: 'address', value: '123 Tech Street, San Francisco, CA 94105', icon: 'mapPin' },
    { type: 'phone', value: '+1 (555) 123-4567', icon: 'phone' },
    { type: 'email', value: 'hello@foodpay.com', icon: 'mail' },
  ],

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates on new features and exclusive offers.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',

  // Copyright
  copyrightText: '© 2024 FoodPay. All rights reserved.',

  // App download
  downloadTitle: 'Download Our App',
  appStoreText: 'Download on App Store',
  playStoreText: 'Get it on Google Play',
  appStoreHref: '/app-store',
  playStoreHref: '/play-store',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter subscription logic would go here
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'facebook':
        return <Facebook className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'instagram':
        return <Instagram className="h-5 w-5" />;
      case 'mapPin':
        return <MapPin className="h-4 w-4" />;
      case 'phone':
        return <Phone className="h-4 w-4" />;
      case 'mail':
        return <Mail className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Brand section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-primary mb-4">
              <span data-editable="brandName">{config.brandName}</span>
            </h3>
            <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* App download buttons */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">
                <span data-editable="downloadTitle">{config.downloadTitle}</span>
              </h4>
              <div className="flex flex-col gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleLinkClick(config.appStoreHref)}
                  data-editable-href="appStoreHref"
                  data-href={config.appStoreHref}
                  className="justify-start h-8 text-xs"
                >
                  <span data-editable="appStoreText">{config.appStoreText}</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleLinkClick(config.playStoreHref)}
                  data-editable-href="playStoreHref"
                  data-href={config.playStoreHref}
                  className="justify-start h-8 text-xs"
                >
                  <span data-editable="playStoreText">{config.playStoreText}</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-semibold mb-4">
              <span data-editable="companyTitle">{config.companyTitle}</span>
            </h4>
            <ul className="space-y-2">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h4 className="font-semibold mb-4">
              <span data-editable="legalTitle">{config.legalTitle}</span>
            </h4>
            <ul className="space-y-2">
              {config.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-semibold mb-4">
              <span data-editable="contactTitle">{config.contactTitle}</span>
            </h4>
            <ul className="space-y-3 mb-6">
              {config.contactInfo.map((info, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  {renderIcon(info.icon)}
                  <span className="text-muted-foreground text-sm">
                    <span data-editable={`contactInfo[${idx}].value`}>{info.value}</span>
                  </span>
                </li>
              ))}
            </ul>

            {/* Social links */}
            <div>
              <h5 className="font-semibold mb-3 text-sm">
                <span data-editable="socialTitle">{config.socialTitle}</span>
              </h5>
              <div className="flex gap-3">
                {config.socialLinks.map((social, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleLinkClick(social.href)}
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                    className="p-2 bg-muted hover:bg-accent rounded-lg transition-colors"
                    aria-label={social.platform}
                  >
                    {renderIcon(social.icon)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            <span data-editable="copyrightText">{config.copyrightText}</span>
          </p>
          <p className="text-muted-foreground text-sm italic">
            <span data-editable="tagline">{config.tagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
