import './globals.css';
import { LangProvider } from '../lib/i18n';
import CursorGlow from '../components/CursorGlow';
export const metadata = {
  title: 'Alhousseynou Agne — Ingénieur Informatique & Réseaux',
  description: 'Portfolio d’Alhousseynou Agne : réseaux, systèmes, développement et IA.',
};
export default function RootLayout({ children }) {
  return (<html lang="fr"><body><LangProvider><CursorGlow />{children}</LangProvider></body></html>);
}
