import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { 
  User, 
  Code2, 
  Briefcase, 
  GraduationCap, 
  Languages, 
  Phone, 
  Mail, 
  MapPin, 
  Sparkles,
  ChevronRight,
  FolderGit2,
  Download,
  Bot,
  Cpu
} from 'lucide-react';
import './App.css';

// Scene 3D dynamique réactive
function HeroScene() {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t / 2) * 0.3;
    meshRef.current.rotation.y = Math.cos(t / 2) * 0.3;
  });

  return (
    <group>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#818cf8" />
      <pointLight position={[-10, -10, -5]} intensity={1} color="#c084fc" />
      
      <Float speed={3} rotationIntensity={1.5} floatIntensity={2}>
        <mesh ref={meshRef} position={[0, 0, 0]} scale={2.4}>
          <torusKnotGeometry args={[1, 0.35, 128, 32]} />
          <MeshDistortMaterial
            color="#6366f1"
            attach="material"
            distort={0.4}
            speed={2.5}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Particules en arrière-plan */}
      <Float speed={1.5} floatIntensity={3}>
        <Sphere args={[0.08, 16, 16]} position={[-3, 2, -2]}>
          <meshBasicMaterial color="#38bdf8" />
        </Sphere>
        <Sphere args={[0.12, 16, 16]} position={[3, -2, -1]}>
          <meshBasicMaterial color="#c084fc" />
        </Sphere>
        <Sphere args={[0.06, 16, 16]} position={[2, 3, -3]}>
          <meshBasicMaterial color="#818cf8" />
        </Sphere>
      </Float>
    </group>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('profil');

  // Tableau structuré de compétences
  const skillsCategories = [
    {
      title: "Frontend",
      skills: ["HTML5 / CSS3", "JavaScript", "React", "Bootstrap"]
    },
    {
      title: "Backend",
      skills: ["PHP (CodeIgniter 3)", "Python (Django)"]
    },
    {
      title: "Base de données",
      skills: ["MySQL", "PostgreSQL"]
    },
     {
      title: "Methodologie et conception",
      skills: ["MERISE", "UML"]
    },
    {
      title: "Outils",
      skills: ["Docker", "n8n", "Git / GitHub","Windev 25","Bureautique"]
    }
  ];

  const languages = [
    { name: 'Malagasy', desc: 'Langue maternelle' },
    { name: 'Français', desc: 'Courant' },
    { name: 'Anglais', desc: 'Intermédiaire / Technique' },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'profil':
        return (
          <div className="section-fade-in">
            <div className="hero-banner">
              {/* Photo de Profil Agrandie */}
              <div className="hero-header-profile">
                <div className="avatar-large-frame">
                  <img src="/profil.png" alt="Hajamampionona" className="avatar-large" />
                </div>
                <div className="hero-header-text">
                  <span className="glow-badge">
                    Recherche Stage de 3 à 4 mois | Développeur Web
                  </span>
                  <h1>
                    HAJAMAMPIONONA <br />
                    <span className="gradient-text">Sombiniaina Tsiry</span>
                  </h1>
                  <h2 className="subtitle">
                    Étudiant en 3ᵉ année d'Informatique | Développeur Web Full-Stack
                  </h2>
                </div>
              </div>

              <p className="bio-text mt-6">
                Actuellement en 3ᵉ année d'Informatique à l'Université Saint-Vincent de Paul Akamasoa et titulaire d'un DTS en Informatique, je suis à la recherche d'un stage de 3 mois pour mettre à profit mes compétences techniques et participer activement à vos projets digitaux.
                <br /><br />
                Fort d'une première expérience de 4 mois en milieu ministériel (MTEFop) où j'ai conçu une application de gestion des congés et absences, je maîtrise le cycle de développement web (HTML/CSS, JavaScript, PHP, React, Python Django) ainsi que la gestion de bases de données (MySQL, PostgreSQL).
                <br /><br />
                Rigoureux, autonome et force de proposition, j'apprends rapidement et m'adapte avec aisance aux nouvelles piles technologiques et méthodologies d'équipe.
              </p>

              <div className="highlights-grid mt-6">
                <div className="highlight-card">
                  <h3>Opérationnel & Autonome</h3>
                  <p>Une expérience concrète de 4 mois de stage en développement d'applications web de gestion.</p>
                </div>
                <div className="highlight-card">
                  <h3>Polyvalence Tech</h3>
                  <p>Ailse aussi bien sur l'intégration Frontend (React, HTML/CSS) que le Backend (PHP, Python).</p>
                </div>
                <div className="highlight-card">
                  <h3>Adaptabilité & IA</h3>
                  <p>Inspiration forte pour les nouvelles technologies, l'automatisation n8n et l'intégration de solutions IA.</p>
                </div>
              </div>

              {/* Bouton de téléchargement du CV */}
              <div className="download-cv-wrapper mt-8">
                <a href="/Hajamampionona.pdf" download="Hajamampionona.pdf" className="btn-download-cv">
                  <Download size={20} /> Télécharger mon CV (PDF)
                </a>
              </div>

              <div className="contact-cards mt-8">
                <a href="tel:0389334687" className="contact-card">
                  <Phone className="icon" />
                  <div>
                    <span className="label">Téléphone</span>
                    <span className="val">Yas: 038 93 346 87 <br /> Airtel: 033 72 373 42</span>
                  </div>
                </a>

                <a href="mailto:hajamampiononatsiry@gmail.com" className="contact-card">
                  <Mail className="icon" />
                  <div>
                    <span className="label">Email</span>
                    <span className="val">hajamampiononatsiry@gmail.com</span>
                  </div>
                </a>

                <div className="contact-card">
                  <MapPin className="icon" />
                  <div>
                    <span className="label">Localisation</span>
                    <span className="val">Arrêt bus 141 Andraisoro,<br /> Antananarivo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'competences':
        return (
          <div className="section-fade-in">
            <h2 className="section-title"><Code2 /> Compétences & Technologies</h2>
            
            {/* Tableau des compétences par catégorie */}
            <div className="skills-table-container">
              <table className="skills-table">
                <thead>
                  <tr>
                    <th>Domaine</th>
                    <th>Technologies & Outils</th>
                  </tr>
                </thead>
                <tbody>
                  {skillsCategories.map((cat, i) => (
                    <tr key={i}>
                      <td className="cat-title">{cat.title}</td>
                      <td>
                        <div className="tech-badge-group">
                          {cat.skills.map((skill, idx) => (
                            <span key={idx} className="tech-pill">{skill}</span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Section Intérêt Nouvelles Tech & IA */}
            <div className="ai-interest-card mt-8">
              <div className="ai-header">
                <Bot size={24} className="ai-icon" />
                <h3>Intérêt pour les Nouvelles Technologies & IA</h3>
              </div>
              <p>
                Passionné par l'innovation technologique, j'intègre activement les outils d'Intelligence Artificielle et d'automatisation (n8n, API Whatsapp, IA générative) pour créer des applications web modernes, intelligentes et à forte valeur ajoutée.
              </p>
            </div>

            <h2 className="section-title mt-8"><Languages /> Langues</h2>
            <div className="languages-grid">
              {languages.map((lang, i) => (
                <div key={i} className="lang-card">
                  <div className="lang-info">
                    <h3>{lang.name}</h3>
                    <p>{lang.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'projets':
        return (
          <div className="section-fade-in">
            <h2 className="section-title"><FolderGit2 /> Expériences & Projets Réalisés</h2>
            <div className="projects-grid">
              
              {/* Projet 1 */}
              <div className="project-card highlight">
                <div className="project-tag">Stage Professionnel (4 mois)</div>
                <h3>1- Création d'une application web pour la gestion des congés et absences au sein de MTEFop</h3>
                
                <div className="project-image-container">
                  <img src="/projects/mtefop.png" alt="Interface MTEFop" className="project-img" />
                </div>

                <p className="project-company">Ministère du Travail, de l'Emploi et de la Fonction Publique (MTEFop)</p>
                <div className="tech-tags">
                  <span>CodeIgniter 3</span>
                  <span>MySQL</span>
                  <span>Bootstrap</span>
                  <span>HTML</span>
                  <span>CSS</span>
                </div>
              </div>

              {/* Projet 2 */}
              <div className="project-card">
                <div className="project-tag acad">Projet Applicatif Desktop</div>
                <h3>2- Création d'une application pour la gestion de réservation des véhicules avec JAVA</h3>
                
                <div className="project-image-container">
                  <img src="/projects/java-vehicule.png" alt="Interface Java" className="project-img" />
                </div>

                <p className="project-company">Projet Logiciel Desktop Swing</p>
                <div className="tech-tags">
                  <span>JAVA</span>
                  <span>Swing</span>
                  <span>MySQL</span>
                </div>
              </div>

              {/* Projet 3 */}
              <div className="project-card highlight-ia">
                <div className="project-tag ia-tag"><Cpu size={14} /> Projet Web & IA</div>
                <h3>3- Application web de locations de voiture & Répondeur WhatsApp IA</h3>
                
                <div className="project-image-container">
                  <img src="/projects/rental-ia.png" alt="Interface IA WhatsApp" className="project-img" />
                </div>

                <p className="project-company">Plateforme Web Intelligente & Automatisée</p>
                <div className="tech-tags">
                  <span>Python Django</span>
                  <span>PostgreSQL</span>
                  <span>React</span>
                  <span>Docker</span>
                  <span>n8n</span>
                </div>
              </div>

              {/* Projet 4 */}
              <div className="project-card">
                <div className="project-tag acad">Projet Web</div>
                <h3>4- Application web pour la gestion des catalogues et les contenus</h3>
                
                <div className="project-image-container">
                  <img src="/projects/catalogue.png" alt="Interface Catalogue" className="project-img" />
                </div>

                <p className="project-company">Gestionnaire de Contenu Dynamique</p>
                <div className="tech-tags">
                  <span>React</span>
                  <span>PostgreSQL</span>
                  <span>Python Django</span>
                </div>
              </div>

            </div>
          </div>
        );

      case 'parcours':
        return (
          <div className="section-fade-in">
            <h2 className="section-title"><GraduationCap /> Diplômes & Formation</h2>
            <div className="timeline-container">
              
              {/* Université - Licence 3 */}
              <div className="timeline-block">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                 
                  <span className="timeline-year">2025 - 2026</span>
                  <h3>3ème Année en Informatique</h3>
                  <p className="school-name">Université Saint-Vincent de Paul Akamasoa</p>
                  <div className="school-image-container">
                    <img src="/education/akamasoa.jpg" alt="Université Saint-Vincent de Paul Akamasoa" className="school-img" />
                  </div>
                   </div>
              </div>

              {/* Université - DTS */}
              <div className="timeline-block">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-year">2025</span>
                  <h3>Diplôme de Technicien Supérieur (DTS) en Informatique</h3>
                  <p className="school-name">Université Saint-Vincent de Paul Akamasoa - Spécialité Développement Web & Bases de Données</p>
                </div>
              </div>

              {/* Lycée - BACC */}
              <div className="timeline-block">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-year">2023</span>
                  <h3>Baccalauréat Série D</h3>
                  <p className="school-name">Lycée Privé FJKM Fehizoro Andraisoro</p>
                  <div className="school-image-container">
                    <img src="/education/lycee.jpg" alt="Lycée Privé FJKM Fehizoro Andraisoro" className="school-img" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      {/* Canvas 3D d'arrière-plan */}
      <div className="canvas-wrapper">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <HeroScene />
        </Canvas>
      </div>

      {/* BARRE LATÉRALE */}
      <aside className="sidebar">
        <div className="profile-mini">
          <div className="avatar-frame">
            <img src="/profil.png" alt="Profile" className="avatar" />
          </div>
          <div className="profile-names">
            <h3>Mr. Hajamampionona</h3>
            <span>Développeur Web</span>
          </div>
        </div>

        <nav className="nav-menu">
          <button 
            className={`nav-item ${activeSection === 'profil' ? 'active' : ''}`}
            onClick={() => setActiveSection('profil')}
          >
            <User size={20} />
            <span>Profil</span>
            <ChevronRight className="arrow" size={16} />
          </button>

          <button 
            className={`nav-item ${activeSection === 'competences' ? 'active' : ''}`}
            onClick={() => setActiveSection('competences')}
          >
            <Code2 size={20} />
            <span>Compétences</span>
            <ChevronRight className="arrow" size={16} />
          </button>

          <button 
            className={`nav-item ${activeSection === 'projets' ? 'active' : ''}`}
            onClick={() => setActiveSection('projets')}
          >
            <Briefcase size={20} />
            <span>Projets & Stage</span>
            <ChevronRight className="arrow" size={16} />
          </button>

          <button 
            className={`nav-item ${activeSection === 'parcours' ? 'active' : ''}`}
            onClick={() => setActiveSection('parcours')}
          >
            <GraduationCap size={20} />
            <span>Parcours</span>
            <ChevronRight className="arrow" size={16} />
          </button>
        </nav>
      </aside>

      {/* ZONE DE CONTENU PRINCIPAL */}
      <main className="main-content">
        <div className="glass-viewport">
          {renderSection()}
        </div>
      </main>
    </div>
  );
}