import React from 'react';
import { Quote, Star } from 'lucide-react';

const TestimonialSection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Quote className="w-12 h-12 text-white/80 mx-auto mb-6" />
        <blockquote className="text-2xl md:text-3xl font-medium text-white mb-8 leading-relaxed">
          "I got my first job thanks to QuickHire! The templates are so professional and the process was incredibly easy."
        </blockquote>
        <div className="flex justify-center mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
          ))}
        </div>
        <cite className="text-white/90 text-lg">
          - Sarah Chen, Marketing Assistant
        </cite>
      </div>
    </section>
  );
};

export default TestimonialSection;