import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';

function RotatingGlobe() {
  return (
    <Canvas camera={{ position: [0, 0, 3] }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Sphere args={[1, 32, 32]} rotation={[0, 0, 0]}>
        <meshStandardMaterial color="#3b82f6" wireframe />
      </Sphere>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
    </Canvas>
  );
}

const projects = [
  {
    title: 'Multi-Cloud Infrastructure Platform',
    description: 'Built HIPAA-compliant infrastructure across AWS, Azure, and GCP with 99.99% uptime',
    tech: ['Kubernetes', 'Terraform', 'AWS', 'Azure'],
    category: 'infrastructure',
    gradient: 'from-blue-600 to-cyan-500'
  },
  {
    title: 'GitOps CI/CD Pipeline',
    description: 'Architected automated deployment pipelines reducing release failures by 50%',
    tech: ['Jenkins', 'ArgoCD', 'GitLab', 'Docker'],
    category: 'automation',
    gradient: 'from-teal-600 to-emerald-500'
  },
  {
    title: 'DevSecOps Automation Suite',
    description: 'Implemented security scanning and compliance-as-code reducing vulnerabilities by 50%',
    tech: ['Vault', 'Trivy', 'OPA', 'Snyk'],
    category: 'security',
    gradient: 'from-cyan-600 to-blue-500'
  },
  {
    title: 'Observability & Monitoring System',
    description: 'Built centralized monitoring reducing MTTR and enabling proactive incident response',
    tech: ['Prometheus', 'Grafana', 'ELK', 'OpenTelemetry'],
    category: 'monitoring',
    gradient: 'from-blue-500 to-teal-600'
  },
  {
    title: 'Microservices Migration',
    description: 'Transformed monolithic apps to containerized microservices boosting efficiency by 35%',
    tech: ['Kubernetes', 'Helm', 'Docker', 'Istio'],
    category: 'infrastructure',
    gradient: 'from-emerald-600 to-teal-500'
  },
  {
    title: 'Cloud Cost Optimization',
    description: 'Implemented auto-scaling and resource optimization reducing cloud spend by 20%',
    tech: ['AWS', 'Python', 'Terraform', 'Ansible'],
    category: 'automation',
    gradient: 'from-cyan-500 to-blue-600'
  }
];

const categories = ['all', 'infrastructure', 'automation', 'security', 'monitoring'];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" ref={ref} className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Real-world solutions delivering measurable impact
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full capitalize transition-all ${
                filter === cat
                  ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-teal-400 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-1 text-sm text-blue-600 dark:text-teal-400 hover:underline"
                  >
                    <ExternalLink size={16} />
                    View Details
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-1 text-sm text-blue-600 dark:text-teal-400 hover:underline"
                  >
                    <Github size={16} />
                    Source
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="h-64 rounded-xl overflow-hidden"
        >
          <RotatingGlobe />
        </motion.div>
      </div>
    </section>
  );
}
