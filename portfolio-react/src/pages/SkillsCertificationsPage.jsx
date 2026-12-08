import { useOutletContext } from 'react-router-dom';
import SkillsSection from '../components/SkillsSection';
import CertificationsSection from '../components/CertificationsSection';

export default function SkillsCertificationsPage() {
  const { onPreviewAsset } = useOutletContext();
  return (
    <>
      <SkillsSection />
      <CertificationsSection onPreviewAsset={onPreviewAsset} />
    </>
  );
}
