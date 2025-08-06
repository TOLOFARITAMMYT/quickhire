import React from 'react';
import { Layout, Edit3, Download } from 'lucide-react';

const HowItWorksSection = () => {
  const steps = [
    {
      icon: Layout,
      title: 'Choose Template',
      description: 'Pick from our collection of clean, professional templates designed by experts'
    },
    {
      icon: Edit3,
      title: 'Fill In Your Info',
      description: 'Add your details with our guided form - we\'ll help you write compelling content'
    },
    {
      icon: Download,
      title: 'Download as PDF',
      description: 'Get your polished resume instantly as a PDF, ready to send to employers'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Create your professional resume in just three simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-green-500 w-16 h-16 mx-auto rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;