import Nav from '../components/Nav';
import Hero from '../components/Hero';
import { About, Skills, Experience, Certifications } from '../components/Sections';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Gallery from '../components/Gallery';
import Loader from '../components/Loader';
import Chatbot from '../components/Chatbot';
import ScrollButtons from '../components/ScrollButtons';
import { getContent } from '../lib/content';
export const revalidate = 60; // le site relit la base toutes les 60 secondes au plus
export default async function Home() {
  const c = await getContent();
  return (<><Loader /><Nav /><main><Hero /><About /><Skills skills={c.skills} /><Projects projects={c.projects} /><Experience experiences={c.experiences} /><Gallery items={c.gallery} /><Certifications certs={c.certs} /><Contact /></main>
    <footer className="text-center text-sm text-muted py-8 border-t border-line">© 2026 Alhousseynou Agne — mademba.dev</footer><Chatbot /><ScrollButtons /></>);
}
