import React, { useState } from 'react'
import {
  Container,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  AppBar,
  Toolbar,
} from '@mui/material'
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  ArrowRight,
} from 'lucide-react'

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home')

  const navSections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
  ]

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1419 0%, #1a1f2e 100%)',
        color: '#f5f5f5',
        fontFamily: '"Geist", sans-serif',
      }}
    >
      {/* Navigation */}
      <AppBar position="sticky" elevation={0}>
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            py: 1,
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #d4a574 0%, #e8b88a 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.5px',
            }}
          >
            Mahima Sutar
          </Typography>

          {/* Desktop Navigation */}
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              gap: 3,
              alignItems: 'center',
            }}
          >
            {navSections.map((section) => (
              <Button
                key={section.id}
                onClick={() => handleNavClick(section.id)}
                sx={{
                  color: activeSection === section.id ? '#d4a574' : '#f5f5f5',
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: activeSection === section.id ? 600 : 500,
                  transition: 'color 0.3s',
                  '&:hover': {
                    color: '#d4a574',
                  },
                }}
              >
                {section.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Home Section */}
      <Box
        id="home"
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          py: 8,
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2rem', md: '3.5rem' },
              fontWeight: 700,
              mb: 2,
              background: 'linear-gradient(135deg, #f5f5f5 0%, #b8b8b8 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Full-Stack Software Engineer
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: '#b8b8b8',
              mb: 4,
              fontSize: { xs: '1rem', md: '1.25rem' },
              fontWeight: 400,
            }}
          >
            Full-Stack Developer with 1 year of hands-on experience in React.js, Java, and Django
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mb: 4 }}>
            <Button
              variant="contained"
              onClick={() => handleNavClick('contact')}
              sx={{
                background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.8) 0%, rgba(212, 165, 116, 0.6) 100%)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#f5f5f5',
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
                '&:hover': {
                  background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.9) 0%, rgba(212, 165, 116, 0.7) 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 40px rgba(139, 115, 85, 0.3)',
                },
              }}
            >
              Get In Touch
            </Button>
            <Button
              variant="outlined"
              onClick={() => handleNavClick('projects')}
              sx={{
                color: '#d4a574',
                border: '1px solid rgba(212, 165, 116, 0.5)',
                backdropFilter: 'blur(10px)',
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
                '&:hover': {
                  border: '1px solid rgba(212, 165, 116, 0.8)',
                  background: 'rgba(212, 165, 116, 0.1)',
                },
              }}
            >
              View My Work
            </Button>
          </Box>

          {/* Social Links */}
          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', mt: 4 }}>
            <Box
              component="a"
              href="mailto:mahisutar2003@gmail.com"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: '#b8b8b8',
                textDecoration: 'none',
                transition: 'color 0.3s',
                '&:hover': {
                  color: '#d4a574',
                },
              }}
            >
              <Mail size={20} />
              <span>Email</span>
            </Box>
            <Box
              component="a"
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: '#b8b8b8',
                textDecoration: 'none',
                transition: 'color 0.3s',
                '&:hover': {
                  color: '#d4a574',
                },
              }}
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </Box>
            <Box
              component="a"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: '#b8b8b8',
                textDecoration: 'none',
                transition: 'color 0.3s',
                '&:hover': {
                  color: '#d4a574',
                },
              }}
            >
              <Github size={20} />
              <span>GitHub</span>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* About Section */}
      <Box
        id="about"
        sx={{
          py: 8,
          background: 'rgba(255, 255, 255, 0.02)',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 4,
              color: '#d4a574',
              textAlign: 'center',
            }}
          >
            About Me
          </Typography>
          <Card
            sx={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography sx={{ fontSize: '1.05rem', lineHeight: 1.8, color: '#f5f5f5' }}>
          I'm a Full-Stack Developer with 1 year of hands-on experience in building responsive and user-friendly web applications. My core expertise lies in React.js, HTML, CSS, and Bootstrap, along with strong backend development skills in Java, Python (Django), and MySQL.
<br />
          I have solid experience in REST API integration and end-to-end full-stack development. I contributed to JobHustle.ai, an AI-powered recruitment platform, where I worked on role-based dashboards and seamless UI–backend automation. Additionally, I developed a Production Management System (PMS) to optimize manufacturing workflows and improve operational efficiency.
<br />
          I'm a fast learner with strong problem-solving abilities and a passion for building scalable, modern, and impactful web solutions.              </Typography>
            </CardContent>
          </Card>
        </Container>
      </Box>

      {/* Experience Section */}
      <Box
        id="experience"
        sx={{
          py: 8,
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 4,
              color: '#d4a574',
              textAlign: 'center',
            }}
          >
            Work Experience
          </Typography>

          <Grid container spacing={3}>
            {[
              {
                title: 'Software Trainee Engineer',
                company: 'The Data Tech Labs',
                duration: 'Apr 2025 - Present',
                highlights: [
                  'Developing and maintaining responsive web applications',
                  'Working with modern tech stack and cloud solutions',
                  'Collaborating with cross-functional development teams',
                ],
              },
              {
                title: 'Frontend Developer | React.js | JavaScript | HTML/CSS',
                company: 'Code Clause',
                duration: 'Jul 2024 - Aug 2024 (Remote)',
                highlights: [
                  'Developed role-based dashboards for Admin, Employer, and Talent stakeholders',
                  'Built AI Interview Bot and MCQ Quiz Bot modules in JobHustle.AI',
                  'Contributed to Smart Clinic System admin dashboards, reducing manual workload by 40%',
                  'Implemented responsive UI for PMS (Production Management System)',
                ],
              },
              {
                title: 'Java Developer | React.js | JavaScript | Core Java',
                company: 'Yhills',
                duration: 'Apr 2023 - May 2023 (Remote)',
                highlights: [
                  'Developed static and dynamic web components for client projects',
                  'Practiced real-world application of programming skills',
                  'Enhanced understanding of web architecture and responsive design',
                ],
              },
            ].map((exp, index) => (
              <Grid item xs={12} key={index}>
                <Card
                  sx={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                    transition: 'all 0.3s',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.08)',
                      boxShadow: '0 12px 40px rgba(212, 165, 116, 0.15)',
                      transform: 'translateY(-4px)',
                      border: '1px solid rgba(255, 255, 255, 0.25)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: '#d4a574' }}>
                      {exp.title}
                    </Typography>
                    <Typography sx={{ color: '#b8b8b8', mb: 1, fontSize: '0.95rem' }}>
                      {exp.company} • {exp.duration}
                    </Typography>
                    <Box component="ul" sx={{ pl: 2, mt: 2 }}>
                      {exp.highlights.map((highlight, i) => (
                        <Typography
                          component="li"
                          key={i}
                          sx={{ color: '#f5f5f5', mb: 1, fontSize: '0.95rem' }}
                        >
                          {highlight}
                        </Typography>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Projects Section */}
      <Box
        id="projects"
        sx={{
          py: 8,
          background: 'rgba(255, 255, 255, 0.02)',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 4,
              color: '#d4a574',
              textAlign: 'center',
            }}
          >
            Featured Projects
          </Typography>

          <Grid container spacing={3}>
            {[
              {
                title: 'Women Safety Application',
                description: 'Developed a women\'s safety Android application aimed at improving personal security. The app incorporates critical features such as SOS alerts, real-time location tracking, emergency contact notifications, and instant access to safety resources.',
                technologies: ['Java', 'XML', 'Firebase', 'Android Studio'],
                duration: '2022 - 2024',
              },
              {
                title: 'Crop Recommendation System',
                description: 'Developed a Crop Recommendation System using Machine Learning to assist farmers in selecting the most suitable crop based on soil nutrients (N, P, K), weather conditions, and rainfall. The system predicts the optimal crop for cultivation and provides fertilizer and seed recommendations, enhancing yield and resource efficiency.',
                technologies: ['Python', 'Machine Learning', 'scikit-learn', 'Flask/Django'],
                duration: '2025 - Present',
              },
              {
                title: 'Smart Clinic Management System',
                description: 'Web application designed to streamline and digitize operations in small to mid-sized clinics. The system reduces administrative workload by offering a centralized platform to manage patient information, appointments, and medical reports efficiently, reducing manual workload by 40%.',
                technologies: ['Java', 'PHP', 'MySQL', 'HTML', 'CSS'],
                duration: '2022 - 2023',
              },
            ].map((project, index) => (
              <Grid item xs={12} key={index}>
                <Card
                  sx={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                    transition: 'all 0.3s',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.08)',
                      boxShadow: '0 12px 40px rgba(212, 165, 116, 0.15)',
                      transform: 'translateY(-4px)',
                      border: '1px solid rgba(255, 255, 255, 0.25)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: '#d4a574' }}>
                        {project.title}
                      </Typography>
                      <Typography sx={{ color: '#b8b8b8', fontSize: '0.85rem' }}>
                        {project.duration}
                      </Typography>
                    </Box>
                    <Typography sx={{ color: '#f5f5f5', mb: 3, fontSize: '0.95rem', lineHeight: 1.6 }}>
                      {project.description}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {project.technologies.map((tech, i) => (
                        <Chip
                          key={i}
                          label={tech}
                          sx={{
                            background: 'rgba(212, 165, 116, 0.15)',
                            border: '1px solid rgba(212, 165, 116, 0.3)',
                            backdropFilter: 'blur(10px)',
                            color: '#f5f5f5',
                            fontWeight: 500,
                          }}
                        />
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Skills Section */}
      <Box
        id="skills"
        sx={{
          py: 8,
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 4,
              color: '#d4a574',
              textAlign: 'center',
            }}
          >
            Technical Skills
          </Typography>

          <Grid container spacing={3}>
            {[
              {
                category: 'Languages & Platforms',
                skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Core Java', 'Python'],
              },
              {
                category: 'Frameworks',
                skills: ['React.js', 'Spring Boot', 'Hibernate', 'Collections', 'JDBC'],
              },
              {
                category: 'Databases',
                skills: ['SQL', 'MySQL'],
              },
              {
                category: 'IDE & Tools',
                skills: ['IntelliJ IDEA', 'MySQL Workbench', 'Android Studio', 'Visual Studio', 'Postman'],
              },
            ].map((skillGroup, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Card
                  sx={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                    height: '100%',
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#d4a574' }}>
                      {skillGroup.category}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {skillGroup.skills.map((skill, i) => (
                        <Chip
                          key={i}
                          label={skill}
                          sx={{
                            background: 'rgba(212, 165, 116, 0.15)',
                            border: '1px solid rgba(212, 165, 116, 0.3)',
                            backdropFilter: 'blur(10px)',
                            color: '#f5f5f5',
                            fontWeight: 500,
                          }}
                        />
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Education Section */}
      <Box
        id="education"
        sx={{
          py: 8,
          background: 'rgba(255, 255, 255, 0.02)',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 4,
              color: '#d4a574',
              textAlign: 'center',
            }}
          >
            Education
          </Typography>

          <Grid container spacing={3}>
            {[
              {
                degree: "Bachelor's of Engineering (CSE)",
                institution: 'KBCNMU',
                year: '2021 - 2024',
                cgpa: '85.15%',
              },
              {
                degree: 'Diploma in Computer Science Engineering',
                institution: 'MSBTE',
                year: '2018 - 2021',
                cgpa: '91.37%',
              },
              {
                degree: 'SSC (NASHIK BOARD)',
                institution: 'NASHIK BOARD',
                year: '2017 - 2018',
                cgpa: '70%',
              },
            ].map((edu, index) => (
              <Grid item xs={12} key={index}>
                <Card
                  sx={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: '#d4a574' }}>
                      {edu.degree}
                    </Typography>
                    <Typography sx={{ color: '#b8b8b8', mb: 1 }}>
                      {edu.institution}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                      <Typography sx={{ color: '#b8b8b8', fontSize: '0.9rem' }}>
                        {edu.year}
                      </Typography>
                      <Typography sx={{ color: '#d4a574', fontWeight: 600 }}>
                        {edu.cgpa}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Certifications Section */}
      <Box
        id="certifications"
        sx={{
          py: 8,
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 4,
              color: '#d4a574',
              textAlign: 'center',
            }}
          >
            Certifications
          </Typography>

          <Grid container spacing={3}>
            {[
              {
                title: 'Google Analytics',
                issuer: 'Google',
              },
              {
                title: 'Front End Developer - HTML',
                issuer: 'Linkedin Leaning',
              },
              {
                title: 'Career Essentials in Business Analysis',
                issuer: 'Microsoft and LinkedIn',
              },
            ].map((cert, index) => (
              <Grid item xs={12} key={index}>
                <Card
                  sx={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                    transition: 'all 0.3s',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.08)',
                      boxShadow: '0 12px 40px rgba(212, 165, 116, 0.15)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box>
                      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: '#d4a574' }}>
                        {cert.title}
                      </Typography>
                      <Typography sx={{ color: '#b8b8b8', fontSize: '0.95rem' }}>
                        {cert.issuer}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Contact Section */}
      <Box
        id="contact"
        sx={{
          py: 8,
          background: 'rgba(255, 255, 255, 0.02)',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="sm">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 4,
              color: '#d4a574',
            }}
          >
            Let's Connect
          </Typography>
          <Typography
            sx={{
              color: '#b8b8b8',
              mb: 4,
              fontSize: '1.05rem',
              lineHeight: 1.8,
            }}
          >
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
            <Box
              component="a"
              href="mailto:mahisutar2003@gmail.com"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                color: '#f5f5f5',
                textDecoration: 'none',
                p: 2,
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s',
                '&:hover': {
                  background: 'rgba(212, 165, 116, 0.15)',
                  border: '1px solid rgba(212, 165, 116, 0.3)',
                  color: '#d4a574',
                },
              }}
            >
              <Mail size={24} />
              <Box>
                <Typography sx={{ fontWeight: 600, fontSize: '0.9rem', color: '#b8b8b8' }}>Email</Typography>
                <Typography sx={{ fontWeight: 500 }}>mahisutar2003@gmail.com</Typography>
              </Box>
            </Box>

            <Box
              component="a"
              href="tel:+919527599941"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                color: '#f5f5f5',
                textDecoration: 'none',
                p: 2,
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s',
                '&:hover': {
                  background: 'rgba(212, 165, 116, 0.15)',
                  border: '1px solid rgba(212, 165, 116, 0.3)',
                  color: '#d4a574',
                },
              }}
            >
              <Phone size={24} />
              <Box>
                <Typography sx={{ fontWeight: 600, fontSize: '0.9rem', color: '#b8b8b8' }}>Phone</Typography>
                <Typography sx={{ fontWeight: 500 }}>+91 9527599941</Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                color: '#f5f5f5',
                p: 2,
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <MapPin size={24} />
              <Box>
                <Typography sx={{ fontWeight: 600, fontSize: '0.9rem', color: '#b8b8b8' }}>Location</Typography>
                <Typography sx={{ fontWeight: 500 }}>Pune, Maharashtra</Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', mt: 6 }}>
            <Box
              component="a"
              href="https://www.linkedin.com/in/mahima-sutar-b235533a9?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BoGJdDV4dS%2FW6W%2FfurlQSVQ%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 48,
                height: 48,
                borderRadius: '12px',
                background: 'rgba(212, 165, 116, 0.15)',
                border: '1px solid rgba(212, 165, 116, 0.3)',
                color: '#d4a574',
                transition: 'all 0.3s',
                '&:hover': {
                  background: 'rgba(212, 165, 116, 0.25)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Linkedin size={24} />
            </Box>
            <Box
              component="a"
              href="https://github.com/iammahimasutar"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 48,
                height: 48,
                borderRadius: '12px',
                background: 'rgba(212, 165, 116, 0.15)',
                border: '1px solid rgba(212, 165, 116, 0.3)',
                color: '#d4a574',
                transition: 'all 0.3s',
                '&:hover': {
                  background: 'rgba(212, 165, 116, 0.25)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Github size={24} />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          py: 4,
          textAlign: 'center',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#b8b8b8',
        }}
      >
        <Typography sx={{ fontSize: '0.9rem' }}>
          © 2026 Mahima Sutar. All rights reserved.
        </Typography>
      </Box>
    </Box>
  )
}
