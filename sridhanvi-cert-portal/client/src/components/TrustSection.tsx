import { Card } from "@/components/ui/card";
import { Shield, Lock, Award } from "lucide-react";

/**
 * Design Philosophy: Modern Corporate Glassmorphism
 * - Three trust cards with glassmorphic styling
 * - Icons representing security, privacy, and achievement
 * - Asymmetric visual weight through varied content
 * - Professional, trustworthy appearance
 */

export default function TrustSection() {
  const trustCards = [
    {
      icon: Shield,
      title: "Authentic Verification",
      description: "Verify official certificates issued by Sridhanvi Industries with complete authenticity assurance.",
    },
    {
      icon: Lock,
      title: "Secure Records",
      description: "Certificate records are maintained securely with industry-standard encryption and data protection protocols.",
    },
    {
      icon: Award,
      title: "Trusted Certification",
      description: "Validate internship achievements with confidence. Every certificate is verified and authenticated.",
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-display text-gray-900 mb-4">
            Why Trust Our Portal?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We maintain the highest standards of security, authenticity, and professionalism.
          </p>
        </div>

        {/* Trust Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trustCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Card
                key={index}
                className="glass p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center h-14 w-14 rounded-lg bg-blue-100 group-hover:bg-blue-200 transition-colors">
                      <Icon className="w-7 h-7 text-blue-600" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-display text-gray-900 mb-3">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                    {card.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
