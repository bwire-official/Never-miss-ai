'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How does Never Miss AI work?",
      answer: "Never Miss AI uses advanced artificial intelligence to answer your business calls 24/7. When a customer calls, our AI greets them professionally, understands their needs, and can book appointments, take messages, or transfer urgent calls to you. It learns your business patterns and handles calls just like a human receptionist would."
    },
    {
      question: "Will customers know they're talking to AI?",
      answer: "Our AI sounds incredibly natural and professional. Most customers can't tell the difference between our AI and a human receptionist. The AI uses natural language processing to understand context, respond appropriately, and maintain professional conversations that represent your business well."
    },
    {
      question: "How quickly can I get started?",
      answer: "Setup takes just 15 minutes! Simply connect your phone number, provide basic information about your business and services, and our AI will start handling your calls immediately. No complex configuration or training required - our system is designed to work out of the box."
    },
    {
      question: "What if I need to speak with a customer directly?",
      answer: "You can always take over calls when needed. The AI can transfer urgent calls to you immediately, or you can set specific times when you want to handle calls personally. You have full control over when the AI handles calls versus when you want to be available."
    },
    {
      question: "Is my customer data secure?",
      answer: "Absolutely. We use enterprise-grade security with end-to-end encryption for all calls and data. Your customer information is stored securely and never shared with third parties. We're HIPAA compliant and follow strict data protection protocols to keep your business and customer information safe."
    },
    {
      question: "Can the AI handle my specific type of business?",
      answer: "Yes! Our AI is trained specifically for tradespeople including plumbers, electricians, HVAC technicians, and other service professionals. It understands industry terminology, common customer questions, and can handle emergency calls, appointment scheduling, and service inquiries with the expertise your customers expect."
    },
    {
      question: "What if the AI can't answer a question?",
      answer: "The AI is designed to handle 95% of common customer inquiries. For complex questions it can't answer, it will take a detailed message and ensure you receive all the information. You can also set up specific scenarios where the AI transfers calls directly to you."
    },
    {
      question: "How much does it cost?",
      answer: "We offer flexible pricing starting at $0.15 per minute for pay-as-you-go, or $499/month for unlimited calls. There are no setup fees, no long-term contracts, and you can cancel anytime. Most businesses see ROI within the first month through additional jobs they would have missed."
    },
    {
      question: "Can I customize the AI's responses?",
      answer: "Yes! You can customize greeting messages, business hours, services offered, and specific responses to common questions. The AI learns from your business patterns and can be trained to handle your unique processes and customer interactions."
    },
    {
      question: "What happens if there's a technical issue?",
      answer: "We provide 24/7 technical support and have 99.9% uptime. If there are any issues, calls automatically fall back to your regular voicemail, and we'll notify you immediately. Our support team is always available to help resolve any problems quickly."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      id="faq" 
      className="py-24 bg-white relative overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-600 uppercase tracking-widest mb-4">
            <div className="w-6 h-px bg-linear-to-r from-transparent to-teal-400"></div>
            <span>Frequently Asked</span>
            <div className="w-6 h-px bg-linear-to-r from-teal-400 to-transparent"></div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
            Questions &
            <span className="block text-teal-600">
              Answers
            </span>
          </h2>
          
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to know about Never Miss AI and how it can transform your business.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white/40 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg overflow-hidden hover:bg-white/50 transition-all duration-300"
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 flex items-center justify-between hover:bg-white/30 transition-all duration-300"
                >
                  <h3 className="text-lg font-semibold text-slate-900 pr-4">
                    {faq.question}
                  </h3>
                  
                  {/* Plus/Minus Icon */}
                  <div className="shrink-0">
                    <svg 
                      className={`w-6 h-6 text-teal-500 transition-transform duration-300 ${
                        openIndex === index ? 'rotate-45' : ''
                      }`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                  </div>
                </button>

                {/* Answer */}
                <div className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 pb-6">
                    <p className="text-slate-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
