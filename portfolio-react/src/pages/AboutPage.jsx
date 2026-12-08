import { useOutletContext } from 'react-router-dom';
import AboutSection from '../components/AboutSection';

export default function AboutPage() {
  const { onOpenResume } = useOutletContext();
  return <AboutSection onOpenResume={onOpenResume} />;
}
