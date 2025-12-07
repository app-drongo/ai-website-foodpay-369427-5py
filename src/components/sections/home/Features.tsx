'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Smartphone, CreditCard, Clock, Shield, MapPin, Zap, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Everything You Need in One App',
  subtitle:
    'From craving to satisfaction, FoodPay handles every step with cutting-edge technology and user-first design.',
  ctaText: 'Get Started Today',
  ctaHref: '/signup',
  features: [
    {
      icon: 'Smartphone',
      title: 'Smart Food Discovery',
      description:
        'AI-powered recommendations based on your taste preferences, dietary restrictions, and local favorites.',
      badge: 'AI-Powered',
    },
    {
      icon: 'CreditCard',
      title: 'Seamless Payments',
      description:
        'Split bills, pay with crypto, or use our digital wallet. Multiple payment options in one secure platform.',
      badge: 'Secure',
    },
    {
      icon: 'Clock',
      title: 'Real-Time Tracking',
      description:
        'Track your order from kitchen to doorstep with live updates and accurate delivery estimates.',
      badge: 'Live Updates',
    },
    {
      icon: 'Shield',
      title: 'Advanced Security',
      description:
        'Bank-grade encryption, biometric authentication, and fraud protection for all your transactions.',
      badge: 'Protected',
    },
    {
      icon: 'MapPin',
      title: 'Smart Delivery',
      description:
        'Optimized routing, contactless delivery options, and precise location tracking for perfect deliveries.',
      badge: 'Optimized',
    },
    {
      icon: 'Zap',
      title: 'Lightning Fast',
      description:
        'Sub-second payment processing and instant order confirmations powered by our advanced infrastructure.',
      badge: 'Instant',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Smartphone,
      CreditCard,
      Clock,
      Shield,
      MapPin,
      Zap,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Smartphone;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to revolutionize your food experience?
            </h3>
            <p className="text-primary-foreground/90 mb-8 text-lg">
              Join thousands of users who've already made the switch to smarter food delivery and
              payments.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-background text-foreground hover:bg-background/90 font-semibold px-8 py-3 text-lg group"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
