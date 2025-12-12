import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Cloud, Code, Shield, Activity, Database, Cpu, Server, GitBranch, ChevronDown, Zap } from 'lucide-react';

const skillCategories = [
  {
    title: 'Cloud Platforms',
    icon: Cloud,
    color: 'from-blue-600 to-cyan-500',
    skills: [
      { name: 'AWS', level: 95, subskills: 'EC2, S3, Lambda, RDS, ECS' },
      { name: 'Azure', level: 90, subskills: 'VMs, AKS, DevOps, App Service' },
      { name: 'GCP', level: 85, subskills: 'Compute, GKE, Cloud Functions' }
    ]
  },
  {
    title: 'Container Orchestration',
    icon: Server,
    color: 'from-teal-600 to-green-500',
    skills: [
      { name: 'Kubernetes', level: 95, subskills: 'Helm, RBAC, StatefulSets' },
      { name: 'Docker', level: 98, subskills: 'Images, Compose, Registry' },
      { name: 'Helm', level: 90, subskills: 'Charts, Operators, Package Mgmt' }
    ]
  },
  {
    title: 'Infrastructure as Code',
    icon: Code,
    color: 'from-purple-600 to-pink-500',
    skills: [
      { name: 'Terraform', level: 95, subskills: 'Modules, State, Multi-Cloud' },
      { name: 'Ansible', level: 88, subskills: 'Playbooks, Roles, Automation' },
      { name: 'CloudFormation', level: 85, subskills: 'Stacks, Templates' }
    ]
  },
  {
    title: 'CI/CD & GitOps',
    icon: GitBranch,
    color: 'from-orange-600 to-red-500',
    skills: [
      { name: 'Jenkins', level: 92, subskills: 'Pipelines, Groovy, Plugins' },
      { name: 'ArgoCD', level: 90, subskills: 'GitOps, Sync, App Deployment' },
      { name: 'GitHub Actions', level: 93, subskills: 'Workflows, Runners, Artifacts' }
    ]
  },
  {
    title: 'Security & Compliance',
    icon: Shield,
    color: 'from-red-600 to-rose-500',
    skills: [
      { name: 'Vault', level: 88, subskills: 'Secrets, Auth, Encryption' },
      { name: 'Trivy', level: 90, subskills: 'Scanning, Vulnerabilities' },
      { name: 'OPA', level: 85, subskills: 'Policies, Compliance Automation' }
    ]
  },
  {
    title: 'Monitoring & Observability',
    icon: Activity,
    color: 'from-yellow-600 to-orange-500',
    skills: [
      { name: 'Prometheus', level: 93, subskills: 'Metrics, Scraping, Alerts' },
      { name: 'Grafana', level: 92, subskills: 'Dashboards, Visualizations' },
      { name: 'ELK Stack', level: 88, subskills: 'Logs, Beats, Kibana' }
    ]
  },
  {
    title: 'Programming',
    icon: Cpu,
    color: 'from-indigo-600 to-blue-500',
    skills: [
      { name: 'Python', level: 90, subskills: 'Automation, Data, APIs' },
      { name: 'Go', level: 85, subskills: 'Microservices, CLI Tools' },
      { name: 'Bash', level: 95, subskills: 'Scripting, Automation, DevOps' }
    ]
  },
  {
    title: 'Databases',
    icon: Database,
    color: 'from-green-600 to-emerald-500',
    skills: [
      { name: 'PostgreSQL', level: 85, subskills: 'Replication, Optimization' },
      { name: 'MongoDB', level: 82, subskills: 'Collections, Aggregation' },
      { name: 'Redis', level: 88, subskills: 'Caching, Queues, Pub/Sub' }
    ]
  }
];

function SkillBar({ name, level, delay, subskills, color }: { name: string; level: number; delay: number; subskills: string; color: string }) {
  const ref = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="mb-5"
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
        className="w-full text-left p-3 rounded-lg transition-all duration-300 dark:hover:bg-gray-600/30"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{name}</span>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-bold bg-gradient-to-r ${color} text-white px-2.5 py-1 rounded-full`}>{level}%</span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown size={18} className="text-blue-600 dark:text-teal-400" />
            </motion.div>
          </div>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r ${color} rounded-full`}
            initial={{ width: 0 }}
            animate={isInView ? { width: `${level}%` } : { width: 0 }}
            transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          />
        </div>
      </motion.button>

      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={isExpanded ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="mt-2 ml-4 pl-3 border-l-2 border-blue-400">
          <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">{subskills}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [expandedCategory, setExpandedCategory] = useState<number | null>(null);

  return (
    <section id="skills" ref={ref} className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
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
              Skills & Expertise
            </h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Click any skill to see detailed subskills and expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.08 }}
              onMouseEnter={() => setExpandedCategory(categoryIndex)}
              onMouseLeave={() => setExpandedCategory(null)}
              className="group"
            >
              <motion.div
                whileHover={{ translateY: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                className={`bg-gradient-to-br ${category.color} p-0.5 rounded-2xl h-full transition-all duration-300`}
              >
                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl h-full flex flex-col">
                  <motion.div
                    className="flex items-center gap-3 mb-6"
                    animate={expandedCategory === categoryIndex ? { scale: 1.05 } : { scale: 1 }}
                  >
                    <motion.div
                      className={`p-3 bg-gradient-to-br ${category.color} rounded-xl`}
                      animate={expandedCategory === categoryIndex ? { rotate: 360 } : { rotate: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      <category.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">
                      {category.title}
                    </h3>
                  </motion.div>

                  <div className="flex-1 space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={categoryIndex * 0.08 + skillIndex * 0.05}
                        subskills={skill.subskills}
                        color={category.color}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-700 px-8 py-6 rounded-2xl">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
              <Zap className="text-white" size={24} />
            </div>
            <div className="text-left">
              <p className="text-sm text-gray-600 dark:text-gray-400">Quick Tip</p>
              <p className="font-semibold text-gray-800 dark:text-gray-200">Click skills to expand and view detailed expertise</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
