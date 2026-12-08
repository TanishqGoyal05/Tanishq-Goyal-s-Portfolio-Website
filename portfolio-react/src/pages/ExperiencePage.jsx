import { useOutletContext } from 'react-router-dom';
import ExperienceSection from '../components/ExperienceSection';

export default function ExperiencePage() {
  const { onSelectProject, onPreviewAsset } = useOutletContext();
  return (
    <ExperienceSection
      onSelectProject={onSelectProject}
      onPreviewAsset={onPreviewAsset}
    />
  );
}
