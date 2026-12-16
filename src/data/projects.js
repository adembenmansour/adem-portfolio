import richaImage from '../assets/projects/richa.png';
import jenkinsImage from '../assets/projects/jenkins.png';
import vpnQosImage from '../assets/projects/vpn-qos.png';
import industrialAiImage from '../assets/projects/industrial-ai.png';

export const projects = [
  {
    id: 'richa',
    number: '01',
    title: 'RICHA',
    subtitle: 'Cloud-Native E-commerce Platform',
    accent: '#00B8FF',
    featured: true,
    image: richaImage,
    imageAlt: 'RICHA cloud-native e-commerce platform and Kubernetes cluster visualization',
    description:
      'Full-stack e-commerce platform featuring an administration dashboard, server-sent event notifications, containerized deployment, reverse proxy configuration, CI/CD workflows, infrastructure provisioning, and monitoring.',
    technologies: [
      'React',
      'Node.js',
      'MongoDB',
      'Docker',
      'Kubernetes',
      'GitHub Actions',
      'Terraform',
      'Ansible',
    ],
    highlights: [
      'Built an interactive administration dashboard paired with real-time Server-Sent Events (SSE) notifications.',
      'Containerized application services with Docker and orchestrated deployment workloads on Kubernetes.',
      'Configured reverse proxy routing, automated CI/CD workflows via GitHub Actions, and observability monitoring.',
      'Provisioned and configured infrastructure reproducibly using Terraform and Ansible.',
    ],
    domain: 'Cloud-Native & Infrastructure',
    githubUrl: null, // Configure verified repository URL when published
  },
  {
    id: 'jenkins-cicd',
    number: '02',
    title: 'Jenkins CI/CD Pipeline',
    subtitle: 'Automated Build, Quality & Container Delivery',
    accent: '#477BFF',
    featured: false,
    image: jenkinsImage,
    imageAlt: 'Jenkins CI/CD pipeline stages from code and build to test and deployment',
    description:
      'Automated CI/CD pipeline integrating source control, dependency installation, testing, code quality verification, Docker image creation, application deployment, and health checks.',
    technologies: ['Jenkins', 'GitHub', 'Python', 'Flask', 'Docker'],
    highlights: [
      'Connected GitHub source control to trigger automated multi-stage Jenkins pipelines.',
      'Automated Python dependency installation, testing, and code quality verification gates.',
      'Built Docker images and deployed the Flask application with automated post-deploy health checks.',
    ],
    domain: 'DevOps & Release Engineering',
    githubUrl: null, // Configure verified repository URL when published
  },
  {
    id: 'secure-vpn-qos',
    number: '03',
    title: 'Secure VPN & QoS Network Analysis',
    subtitle: 'Encrypted Tunneling & Traffic Performance Engineering',
    accent: '#22D3EE',
    featured: false,
    image: vpnQosImage,
    imageAlt: 'Secure VPN tunnel and QoS network traffic analysis topology',
    description:
      'Secure VPN communication between Linux virtual machines, network connectivity and throughput testing, traffic analysis, and QoS visualization.',
    technologies: ['Linux', 'OpenVPN', 'Wireshark', 'iperf3', 'Python'],
    highlights: [
      'Established secure encrypted OpenVPN communication between Linux virtual machines.',
      'Executed network connectivity and throughput testing using iperf3 across tunneled links.',
      'Captured and inspected network traffic with Wireshark and built QoS visualizations in Python.',
    ],
    domain: 'Network Security & Telemetry',
    githubUrl: null, // Configure verified repository URL when published
  },
  {
    id: 'machine-failure-prediction',
    number: '04',
    title: 'Industrial Machine Failure Prediction',
    subtitle: 'Predictive Maintenance ML & Interactive Analytics',
    accent: '#60A5FA',
    featured: false,
    image: industrialAiImage,
    imageAlt: 'Industrial AI machine failure prediction and predictive maintenance telemetry',
    description:
      'Machine learning project designed to predict industrial machine failures using data preprocessing, model training, imbalanced dataset handling, and an interactive Streamlit dashboard.',
    technologies: ['Python', 'Scikit-learn', 'Random Forest', 'SMOTE', 'Streamlit'],
    highlights: [
      'Preprocessed industrial datasets and handled class imbalance using SMOTE resampling.',
      'Trained and evaluated Random Forest models in Scikit-learn for failure prediction.',
      'Delivered an interactive Streamlit dashboard for exploring model predictions.',
    ],
    domain: 'Applied Machine Learning',
    githubUrl: null, // Configure verified repository URL when published
  },
];
