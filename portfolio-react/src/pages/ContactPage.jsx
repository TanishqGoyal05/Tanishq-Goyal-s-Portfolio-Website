import { useOutletContext } from 'react-router-dom';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  const { onOpenResume } = useOutletContext();
  return <ContactSection onOpenResume={onOpenResume} />;
}
