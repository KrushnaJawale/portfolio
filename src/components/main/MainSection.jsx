import AboutSection from './about/AboutSection';
import ServicesSection from './services/ServicesSection';
import ProjectsSection from './projects/ProjectsSection';
import ContactSection from './contact/ContactSection';
import CertificatesSection from './certificates/CertificatesSection';
import EducationSection from './education/EducationSection';

export default function MainSection() {
  return (
    <main>
      <AboutSection />
      <ServicesSection />
      <EducationSection />
      <ProjectsSection />
      <CertificatesSection />
      <ContactSection />
    </main>
  );
}
