import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What is the smallest personal GPS tracker?",
      answer: "The GPSCop device is one of the most compact personal GPS trackers available, measuring just 40 x 45 x 15 mm and weighing 30.5g. It's featherlight, portable, and discreet — perfect for slipping into a child's backpack, a purse, or even under a vehicle seat."
    },
    {
      question: "How long do portable GPS trackers last?",
      answer: "Battery life varies depending on usage, but GPSCop features a 650mAh industrial-grade battery that lasts up to 7 days in Intelligent Mode (with ~2 hours of movement per day). It offers an excellent balance between performance and portability for everyday tracking."
    },
    {
      question: "Does a GPS tracker need a SIM?",
      answer: "Yes. GPS trackers require network connectivity to send real-time location data. GPSCop supports Nano SIM or soft SIM (eSIM) and is compatible with LTE-M (Cat M1) and NB-IoT networks, allowing it to work seamlessly in supported regions without manual SIM configuration."
    },
    {
      question: "What is the best GPS bike tracker?",
      answer: "A good GPS bike tracker needs to be compact, tamper-resistant, and real-time — and GPSCop fits the bill. It can be placed discreetly under a bike seat or inside a storage compartment, and it provides motion detection, real-time tracking, and geo-fencing alerts for full peace of mind."
    },
    {
      question: "Can I track my child with GPS?",
      answer: "Absolutely. GPSCop is ideal for child safety. It offers real-time location tracking, a dedicated SOS button, geo-fencing alerts, and compact size for easy carry in bags or pockets. Parents can track school commutes, receive alerts if their child leaves safe zones, and monitor movement securely via the mobile app."
    }
  ];

  return (
    <section id="faq" className="py-16 bg-white dark:bg-gpscop-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-black dark:text-gpscop-dark mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-black/80 dark:text-gray-600 max-w-2xl mx-auto">
            Find answers to the most common questions about GPSCop tracking devices.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto bg-white dark:bg-white rounded-xl shadow-md p-6">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-black dark:text-gpscop-dark font-medium py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-black/80 dark:text-gray-600 pt-1 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        
        <div className="mt-12 text-center">
          <div className="bg-white dark:bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-black dark:text-gpscop-dark mb-3">Every day, someone loses something — or someone — they wish they'd protected.</h3>
            <p className="text-gpscop-accent font-medium mb-6">GPSCop gives you the power to act before that happens.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#" className="bg-gpscop-accent hover:bg-gpscop-accent/90 text-white py-3 px-6 rounded-lg font-medium">
                Get GPSCop Now
              </a>
              <a href="#contact" className="border border-gpscop-accent text-gpscop-accent hover:bg-gpscop-accent hover:text-white py-3 px-6 rounded-lg font-medium">
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
