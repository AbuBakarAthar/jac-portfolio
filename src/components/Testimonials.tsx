import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CTO at TechCorp',
    company: 'TechCorp',
    content: 'Jace transformed our infrastructure into a secure, scalable platform. His expertise in Kubernetes and cloud automation reduced our deployment time by 60%. Outstanding remote collaboration skills.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    name: 'Michael Chen',
    role: 'VP Engineering at CloudScale',
    company: 'CloudScale',
    content: 'Working with Jace has been transformative for our DevOps culture. His deep understanding of multi-cloud architecture and GitOps helped us achieve 99.99% uptime. A true leader in remote engineering.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Director of Infrastructure at DataFlow',
    company: 'DataFlow',
    content: 'Jace\'s implementation of our DevSecOps pipeline reduced security vulnerabilities by 50%. His ability to mentor teams remotely and drive best practices is exceptional. Highly recommended.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    name: 'David Thompson',
    role: 'Lead Architect at InnovateLabs',
    company: 'InnovateLabs',
    content: 'The observability system Jace built gave us unprecedented visibility into our services. MTTR dropped significantly, and our team operates with much more confidence. Excellent remote communication.',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    name: 'Lisa Anderson',
    role: 'Engineering Manager at SecureHealth',
    company: 'SecureHealth',
    content: 'Jace delivered a HIPAA-compliant platform that exceeded all expectations. His attention to security details and ability to work seamlessly across time zones made the project a success.',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" ref={ref} className="py-20 bg-gradient-to-br from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
            Client Testimonials
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            What colleagues and clients say about working together
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12"
          >
            <Quote className="w-16 h-16 text-blue-600 dark:text-teal-400 mb-6 opacity-20" />

            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              "{testimonials[currentIndex].content}"
            </p>

            <div className="flex items-center gap-4">
              <img
                src={testimonials[currentIndex].avatar}
                alt={testimonials[currentIndex].name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 className="text-lg font-bold text-gray-800 dark:text-gray-200">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {testimonials[currentIndex].role}
                </p>
                <p className="text-sm text-blue-600 dark:text-teal-400">
                  {testimonials[currentIndex].company}
                </p>
              </div>
            </div>
          </motion.div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow"
            >
              <ChevronLeft className="w-6 h-6 text-blue-600 dark:text-teal-400" />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-gradient-to-r from-blue-600 to-teal-500 w-8'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow"
            >
              <ChevronRight className="w-6 h-6 text-blue-600 dark:text-teal-400" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
