import { useOutletContext } from 'react-router-dom';
import ProjectsSection from '../components/ProjectsSection';

export default function ProjectsPage() {
  const { onSelectProject } = useOutletContext();
  return <ProjectsSection onSelectProject={onSelectProject} />;
}
