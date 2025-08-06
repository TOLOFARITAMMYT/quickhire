import React from 'react';
import { Palette, Zap, Download, Smartphone } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Palette,
      title: 'Clean Templates',
      description: 'Professional designs that make you stand out to employers'
    },
    {
      icon: Zap,
      title: 'Auto-formatting',
      description: 'Smart formatting ensures your resume always looks perfect'
    },
    {
      icon: Download,
      title: 'Free Download',
      description: 'Export as PDF instantly - no hidden costs or subscriptions'
    },
    {
      icon: Smartphone,
      title: 'Mobile Support',
      description: 'Build and edit your resume on any device, anywhere'
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful features to help you create the perfect resume
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="bg-gradient-to-br from-blue-100 to-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;