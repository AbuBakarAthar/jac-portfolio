import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Briefcase, Award, Globe, Users, X, ExternalLink } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

const experiences = [
  {
    title: 'Lead Data Engineer',
    company: 'Eventbrite',
    period: '01/2022 – Present',
    description: 'Leading multi-cloud infrastructure design and deployment with 99.99% uptime',
    icon: Briefcase,
    details: 'Architected and managed enterprise-scale cloud infrastructure across AWS, Azure, and GCP. Implemented automated deployment pipelines reducing release time by 60%. Led a team of 5 engineers on infrastructure modernization initiatives.',
    achievements: ['99.99% uptime maintained', '60% faster deployments', '5+ engineers led', '$2M+ cloud cost optimization']
  },
  {
    title: 'DevOps & Cloud Infrastructure Engineer',
    company: 'Contino',
    period: '01/2019 – 12/2021',
    description: 'Designed secure multi-cloud infrastructure, reducing provisioning time by 55%',
    icon: Globe,
    details: 'Designed and implemented security-first infrastructure solutions for Fortune 500 clients. Built comprehensive CI/CD pipelines using Jenkins and ArgoCD. Implemented IaC using Terraform across multiple cloud providers.',
    achievements: ['55% faster provisioning', 'Fortune 500 clients', 'Zero security breaches', '3 successful migrations']
  },
  {
    title: 'DevOps Engineer / SRE',
    company: 'Transcure',
    period: '01/2016 – 12/2018',
    description: 'Managed high-availability platforms with 99.99% uptime and compliance',
    icon: Users,
    details: 'Built and maintained Kubernetes infrastructure supporting 10M+ transactions daily. Implemented comprehensive monitoring and alerting using Prometheus and Grafana. Achieved HIPAA compliance and maintained high-availability standards.',
    achievements: ['10M+ daily transactions', 'HIPAA compliant', '99.99% uptime', 'Kubernetes expertise']
  }
];

const highlights = [
  { label: 'Years Experience', value: '9+', icon: Award },
  { label: 'Uptime Achieved', value: '99.99%', icon: Briefcase },
  { label: 'Cloud Platforms', value: '3', icon: Globe },
  { label: 'Projects Led', value: '50+', icon: Users }
];

function ExperienceCard({ exp, index, isInView, onCardClick }: { exp: typeof experiences[0]; index: number; isInView: boolean; onCardClick: (exp: typeof experiences[0]) => void }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className={`relative mb-12 md:mb-16 flex flex-col md:flex-row items-start md:items-center ${
        isEven ? 'md:flex-row-reverse' : ''
      }`}
    >
      <div className={`md:w-1/2 w-full ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
        <motion.div
          whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
          onClick={() => onCardClick(exp)}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg cursor-pointer transition-all hover:shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <motion.div
              whileHover={{ scale: 1.2, rotate: 10 }}
              className="p-3 bg-gradient-to-br from-blue-100 to-teal-100 dark:from-blue-900 dark:to-teal-900 rounded-xl"
            >
              <exp.icon className="w-6 h-6 text-blue-600 dark:text-teal-400" />
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                {exp.title}
              </h3>
              <p className="text-sm text-blue-600 dark:text-teal-400 font-semibold">{exp.company}</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 font-medium">{exp.period}</p>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{exp.description}</p>
          <motion.div
            className="flex items-center gap-2 text-blue-600 dark:text-teal-400 font-semibold cursor-pointer"
            whileHover={{ gap: '12px' }}
          >
            <span>View Details</span>
            <ExternalLink size={16} />
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-teal-400 rounded-full transform -translate-x-[7px] md:-translate-x-1/2 border-4 border-white dark:border-gray-900 top-8 md:top-auto" />
    </motion.div>
  );
}

function ExperienceModal({ exp, onClose }: { exp: typeof experiences[0] | null; onClose: () => void }) {
  if (!exp) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-teal-500 p-6 flex items-start justify-between rounded-t-3xl">
            <div className="flex items-center gap-4">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="p-4 bg-white/20 rounded-2xl"
              >
                <exp.icon className="w-8 h-8 text-white" />
              </motion.div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">{exp.title}</h2>
                <p className="text-blue-100 font-semibold text-lg">{exp.company}</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-all"
            >
              <X className="w-6 h-6 text-white" />
            </motion.button>
          </div>

          <div className="p-8 space-y-8">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold uppercase mb-2">Period</p>
              <p className="text-lg font-bold text-gray-800 dark:text-gray-200">{exp.period}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold uppercase mb-3">Overview</p>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">{exp.details}</p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold uppercase mb-4">Key Achievements</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {exp.achievements.map((achievement, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-700 rounded-xl"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{achievement}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedExp, setSelectedExp] = useState<typeof experiences[0] | null>(null);

  return (
    <section id="about" ref={ref} className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Passionate about building scalable cloud infrastructure and empowering remote teams
            to deliver exceptional results through automation and DevOps excellence
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6 mb-20">
          {highlights.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.08, boxShadow: '0 15px 40px rgba(59, 130, 246, 0.2)' }}
              className="bg-gradient-to-br from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-2xl text-center cursor-pointer transition-all"
            >
              <item.icon className="w-10 h-10 mx-auto mb-3 text-blue-600 dark:text-teal-400" />
              <div className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-1">
                {item.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">{item.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-teal-500 transform md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <ExperienceCard
              key={index}
              exp={exp}
              index={index}
              isInView={isInView}
              onCardClick={setSelectedExp}
            />
          ))}
        </div>
      </div>

      <ExperienceModal exp={selectedExp} onClose={() => setSelectedExp(null)} />
    </section>
  );
}
