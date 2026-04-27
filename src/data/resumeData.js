export const profile = {
  name: 'Vamshi Kaveti',
  role: 'Senior Backend Engineer',
  tagline: 'Distributed Systems · Workflow Platforms · Cloud',
  location: 'United States',
  status: { label: 'Open to senior backend roles', live: true },
  email: 'Vamshikaveti28@outlook.com',
  phone: '+1 (216) 527-3054',
  links: {
    github: 'https://github.com/VamshiKaveti28',
    linkedin: 'https://www.linkedin.com/in/vamshikaveti/',
    resume: '/docs/resume.pdf',
  },
  summary:
    'I build high-throughput backend systems for fintech and logistics — transaction processing, shipment tracking, and compliance pipelines. Java, Spring Boot, AWS. I care about clean service boundaries, observable systems, and APIs that hold up under load.',
}

export const stats = [
  { value: '20K', unit: 'daily txns', label: 'processed in production fintech systems' },
  { value: '1M+', unit: 'records',   label: 'managed across MassMutual policy services' },
  { value: '35%', unit: 'throughput',label: 'gain via async SQS + service tuning' },
  { value: '99%+',unit: 'uptime',    label: 'on AWS-deployed transaction services' },
]

export const skills = [
  {
    group: 'Languages',
    items: ['Java 8 / 11 / 17', 'Python', 'JavaScript (ES6+)'],
  },
  {
    group: 'Backend',
    items: ['Spring Boot', 'Spring MVC', 'Spring Cloud', 'Spring Data JPA', 'Hibernate', 'Node.js', 'Express.js'],
  },
  {
    group: 'Cloud & Infra',
    items: ['AWS (EC2, S3, Lambda, API Gateway)', 'RDS', 'DynamoDB', 'SQS / SNS', 'CloudWatch', 'CloudFormation', 'IAM', 'Kubernetes'],
  },
  {
    group: 'Data',
    items: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'DynamoDB'],
  },
  {
    group: 'DevOps',
    items: ['GitHub Actions', 'Jenkins', 'Docker', 'Terraform', 'CI/CD pipelines'],
  },
  {
    group: 'Frontend (Supporting)',
    items: ['React.js', 'Redux', 'Tailwind CSS', 'Vue.js'],
  },
  {
    group: 'Testing',
    items: ['JUnit', 'Mockito', 'Selenium', 'Postman'],
  },
  {
    group: 'Security',
    items: ['Spring Security', 'OAuth2', 'JWT', 'IAM', 'Secure API Design'],
  },
]

export const experience = [
  {
    company: 'BLK International',
    role: 'Senior Backend Engineer',
    location: 'USA',
    period: 'Mar 2026 — Present',
    current: true,
    summary:
      'Building backend systems for shipment tracking — order lifecycle, document verification, compliance checks, and payment processing across microservices used by operations teams.',
    bullets: [
      'Improved API performance from 400ms → 230ms by optimizing JPA queries, indexing, and service-level processing under production load.',
      'Built Spring Boot microservices to handle shipment workflows including document upload, validation, and approval stages across teams.',
      'Developed REST APIs enabling real-time shipment tracking and workflow visibility for internal operations and external stakeholders.',
      'Implemented compliance validation and document verification logic, reducing manual review effort and improving processing accuracy.',
      'Set up CI/CD pipelines using GitHub Actions and Docker, reducing deployment time and enabling faster release cycles.',
      'Implemented logging and monitoring with AWS CloudWatch, improving debugging efficiency and cutting production issue resolution time.',
    ],
    stack: ['Java 17', 'Spring Boot', 'PostgreSQL', 'AWS', 'Docker', 'GitHub Actions'],
  },
  {
    company: 'Trailfunds',
    role: 'Backend Engineer',
    location: 'USA',
    period: 'Sep 2025 — Mar 2026',
    summary:
      'Backend services for financial workflows processing 15K–20K daily transactions on Spring Boot microservices.',
    bullets: [
      'Developed Python scripts for transaction validation, reconciliation, and data processing — reducing manual intervention.',
      'Optimized database performance via JPA query tuning, indexing, and query restructuring; reduced latency by 30% under peak load.',
      'Deployed and maintained services on AWS (EC2, RDS, S3) with 99%+ uptime for transaction systems.',
      'Investigated and resolved production issues using logs and root cause analysis, reducing recurring system defects.',
    ],
    stack: ['Spring Boot', 'AWS', 'PostgreSQL', 'JPA'],
  },
  {
    company: 'MassMutual',
    role: 'Backend Engineer',
    location: 'India',
    period: 'Sep 2020 — Dec 2023',
    summary:
      'Spring Boot backend services for insurance systems managing over 1M policy records across multiple microservices.',
    bullets: [
      'Improved system throughput by 35% via service-communication tuning and asynchronous processing on Amazon SQS.',
      'Built AWS workflows using Lambda, S3, and API Gateway to automate data processing — reducing manual effort by 60%.',
      'Designed DynamoDB schemas for high-throughput access patterns, improving read/write performance for large-scale operations.',
      'Built and maintained CI/CD pipelines (Jenkins, GitHub Actions, Docker), reducing deployment effort by 50%.',
      'Implemented authentication and authorization using Spring Security, OAuth2, and JWT.',
    ],
    stack: ['Spring Boot', 'AWS Lambda', 'DynamoDB', 'SQS', 'Jenkins', 'OAuth2'],
  },
  {
    company: 'Smart Interviews',
    role: 'Junior Developer Intern',
    location: 'India',
    period: 'Apr 2019 — Jul 2019',
    summary:
      'Backend modules and REST APIs for a coding-assessment platform handling concurrent users.',
    bullets: [
      'Built server-side validation logic for quiz and assessment workflows.',
      'Reduced page load time by 40% via backend processing optimizations.',
      'Supported frontend integration in JavaScript / HTML / CSS.',
    ],
    stack: ['Spring Boot', 'JavaScript', 'HTML/CSS'],
  },
]

export const projects = [
  {
    name: 'RouteServe API',
    blurb: 'Microservices-based service-routing & request-management backend.',
    description:
      'Designed REST APIs supporting concurrent users with tuned request handling. 35% reduction in response time, 90% test coverage with JUnit + Mockito, containerized with Docker for multi-environment deploys.',
    stack: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Docker', 'JUnit'],
    metrics: [
      { k: 'Response time', v: '−35%' },
      { k: 'Test coverage', v: '90%' },
      { k: 'Services',      v: 'Microservices' },
    ],
    link: 'https://github.com/VamshiKaveti28/RouteServe-API',
  },
  {
    name: 'Certitrack LMS',
    blurb: 'Full-stack learning platform with role-based access control.',
    description:
      'RBAC-driven LMS for managing users, courses, and progress. Backend on Node.js + MySQL with optimized queries — 45% latency reduction under load. Firebase Auth for session management; GitHub Actions for CI/CD.',
    stack: ['React', 'Redux', 'Node.js', 'MySQL', 'Firebase Auth', 'GitHub Actions'],
    metrics: [
      { k: 'API latency', v: '−45%' },
      { k: 'Auth',        v: 'Firebase + RBAC' },
      { k: 'Pipeline',    v: 'GH Actions' },
    ],
    link: 'https://github.com/VamshiKaveti28/CertiTrack-LMS',
  },
]

