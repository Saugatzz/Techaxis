import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Where Is TechAxis Located?",
      answer:
        "Our vision is to be a premier IT Learning Academy, driving digital transformation through education and innovation, and empowering individuals and businesses to achieve their full potential in the digital world.",
    },
    {
      question: "What experience do i need to before joining classes?",
      answer:
        "Our vision is to be a premier IT Learning Academy, driving digital transformation through education and innovation, and empowering individuals and businesses to achieve their full potential in the digital world.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h1 className="text-3xl font-bold text-center mb-2">
            Frequently Asked Question
          </h1>
          <p className="text-gray-500 text-center mb-8">Get to know about us</p>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className={`rounded-lg transition-all duration-300 ${
                    isOpen
                      ? "bg-gradient-to-r from-teal-600 to-teal-500"
                      : "border-b border-gray-200 hover:bg-gradient-to-r hover:from-teal-600 hover:to-teal-500 hover:border-transparent"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className={`w-full py-5 px-6 flex justify-between items-center text-left transition-all duration-300 group ${
                      isOpen ? "text-white" : "text-gray-700 hover:text-white"
                    }`}
                  >
                    <span className="font-medium text-lg">{faq.question}</span>
                    <FiChevronDown
                      className={`w-5 h-5 transition-all duration-300 flex-shrink-0 ml-4 ${
                        isOpen
                          ? "transform rotate-180 text-white"
                          : "text-gray-400 group-hover:text-white"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-white leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 rounded-2xl overflow-hidden shadow-xl">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white rounded-full" />
              <div className="absolute bottom-10 right-10 w-40 h-40 border-2 border-white rounded-full" />
              <div className="absolute top-1/2 left-1/4 w-24 h-24 border-2 border-white rounded-full" />
            </div>
          </div>

          <div className="relative z-10 px-8 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Start Your IT Career with TechAxis
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Whether you are starting fresh or upgrading your skills,{" "}
              <span className="text-white font-medium">TechAxis</span> is here to
              support your <span className="text-white font-medium">IT</span>{" "}
              career journey.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="px-6 py-3 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-blue-700 transition-all duration-200 shadow-lg">
                Book Free Career Counseling
              </button>
              <button className="px-6 py-3 bg-white text-blue-700 rounded-lg font-medium hover:bg-blue-50 transition-all duration-200 shadow-lg flex items-center gap-2">
                Explore Courses
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQSection;