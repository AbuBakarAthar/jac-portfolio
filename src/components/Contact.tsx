import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, Mail, Phone, MapPin, Linkedin, CheckCircle, Zap } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);

    if (!newErrors.name && !newErrors.email && !newErrors.message) {
      setIsSubmitting(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <section id="contact" ref={ref} className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="text-amber-500" size={28} />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Get In Touch
            </h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Let's discuss how I can help with your cloud infrastructure and DevOps needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">
              <motion.a
                href="mailto:jace.devopsengineer@gmail.com"
                whileHover={{ x: 8, boxShadow: '0 8px 20px rgba(59, 130, 246, 0.2)' }}
                className="flex items-center gap-4 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-teal-400 transition-all p-4 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-800"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  className="p-3 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex-shrink-0"
                >
                  <Mail className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Email</p>
                  <p className="font-semibold text-base">jace.devopsengineer@gmail.com</p>
                </div>
              </motion.a>

              <motion.a
                href="tel:9032739111"
                whileHover={{ x: 8, boxShadow: '0 8px 20px rgba(59, 130, 246, 0.2)' }}
                className="flex items-center gap-4 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-teal-400 transition-all p-4 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-800"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  className="p-3 bg-gradient-to-br from-teal-600 to-green-500 rounded-xl flex-shrink-0"
                >
                  <Phone className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Phone</p>
                  <p className="font-semibold text-base">903-273-9111</p>
                </div>
              </motion.a>

              <motion.div
                whileHover={{ x: 8, boxShadow: '0 8px 20px rgba(59, 130, 246, 0.2)' }}
                className="flex items-center gap-4 text-gray-700 dark:text-gray-300 p-4 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-800 transition-all cursor-default"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  className="p-3 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex-shrink-0"
                >
                  <MapPin className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Location</p>
                  <p className="font-semibold text-base">Austin, TX 78758, USA</p>
                </div>
              </motion.div>

              <motion.a
                href="https://www.linkedin.com/in/jace-a-5332bb398/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 8, boxShadow: '0 8px 20px rgba(0, 119, 181, 0.3)' }}
                className="flex items-center gap-4 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-teal-400 transition-all p-4 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-800"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  className="p-3 bg-[#0077B5] rounded-xl flex-shrink-0"
                >
                  <Linkedin className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">LinkedIn</p>
                  <p className="font-semibold text-base">Connect with me</p>
                </div>
              </motion.a>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 p-6 bg-gradient-to-br from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl border border-blue-200 dark:border-blue-900"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex items-center gap-3 mb-3"
              >
                <Zap className="text-amber-500 flex-shrink-0" size={20} />
                <h4 className="font-bold text-gray-800 dark:text-gray-200">
                  Open to Remote Opportunities
                </h4>
              </motion.div>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Passionate about remote collaboration and building distributed teams. Available for full-time positions, consulting, and project-based work.
              </p>
            </motion.div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                Your Name
              </label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                  errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-blue-600'
                } bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:outline-none`}
                placeholder="John Doe"
              />
              {errors.name && <p className="mt-2 text-sm text-red-500 font-medium">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                Your Email
              </label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                  errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-blue-600'
                } bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:outline-none`}
                placeholder="john@example.com"
              />
              {errors.email && <p className="mt-2 text-sm text-red-500 font-medium">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                Message
              </label>
              <motion.textarea
                whileFocus={{ scale: 1.02 }}
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                  errors.message ? 'border-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-blue-600'
                } bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:outline-none resize-none`}
                placeholder="Tell me about your project..."
              />
              {errors.message && <p className="mt-2 text-sm text-red-500 font-medium">{errors.message}</p>}
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting || isSubmitted}
              whileHover={!isSubmitting && !isSubmitted ? { scale: 1.04 } : {}}
              whileTap={!isSubmitting && !isSubmitted ? { scale: 0.96 } : {}}
              className={`w-full py-4 px-6 rounded-xl font-bold text-white shadow-xl transition-all flex items-center justify-center gap-2 text-lg ${
                isSubmitted
                  ? 'bg-gradient-to-r from-green-600 to-emerald-500'
                  : 'bg-gradient-to-r from-blue-600 to-teal-500 hover:shadow-2xl'
              } disabled:opacity-70 disabled:cursor-not-allowed`}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  Sending...
                </>
              ) : isSubmitted ? (
                <>
                  <CheckCircle size={20} />
                  Message Sent!
                </>
              ) : (
                <>
                  <Send size={20} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
