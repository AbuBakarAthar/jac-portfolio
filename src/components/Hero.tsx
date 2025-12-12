import { motion } from 'framer-motion';
import { Download, Mail, Linkedin, ArrowRight, Sparkles } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

export default function Hero() {
  const handleDownloadResume = () => {
    window.open('/jace-a.pdf', '_blank');
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 300, damping: 24 },
    },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <ParticleBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div className="mb-6 flex justify-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-5xl"
            >
              ⚡
            </motion.div>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-blue-600 via-teal-500 to-blue-600 bg-clip-text text-transparent leading-tight"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Jace A.
          </motion.h1>

          <motion.h2
            className="text-2xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6 bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Senior DevOps & Cloud Infrastructure Lead
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Building secure, scalable cloud-native platforms with 9+ years of expertise in
            multi-cloud automation, Kubernetes, and DevSecOps. Remote work advocate driving
            engineering excellence and digital transformation.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.button
              whileHover={{ scale: 1.08, boxShadow: '0 15px 40px rgba(59, 130, 246, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownloadResume}
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-xl font-bold shadow-xl hover:shadow-2xl transition-all"
            >
              <Download size={20} />
              Download Resume
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08, backgroundColor: 'rgba(0, 0, 0, 0.1)' }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToContact}
              className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-xl font-bold shadow-lg border-2 border-blue-600 hover:border-teal-500 transition-all"
            >
              <Mail size={20} />
              Contact Me
            </motion.button>

            <motion.a
              href="https://www.linkedin.com/in/jace-a-5332bb398/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08, boxShadow: '0 15px 40px rgba(0, 119, 181, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-8 py-4 bg-[#0077B5] text-white rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all"
            >
              <Linkedin size={20} />
              LinkedIn
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <motion.div
            className="w-7 h-11 border-2 border-blue-600 dark:border-teal-400 rounded-full flex items-start justify-center p-2"
            whileHover={{ scale: 1.2 }}
          >
            <motion.div
              className="w-1.5 h-2.5 bg-blue-600 dark:bg-teal-400 rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
