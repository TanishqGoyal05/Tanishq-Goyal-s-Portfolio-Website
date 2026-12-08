import { Brain, Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { skillGroups } from '../data/skills';

const groupIcons = {
  languages: Code2,
  'ai-data': Brain,
  'web-db': Globe,
  blockchain: Cpu,
  tools: Wrench,
  learning: Database,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Skills &amp; Credentials</span>
          <h1 className="section-title">Technical Toolkit</h1>
          <p className="section-subtitle">
            Languages, AI &amp; RAG libraries, full-stack frameworks, Web3 tooling,
            and developer environments I use to build and ship.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.id] || Code2;
            return (
              <div
                key={group.id}
                className="card card-interactive skill-group-card"
                style={
                  group.highlight
                    ? {
                        borderColor: 'rgba(34, 211, 238, 0.32)',
                      }
                    : undefined
                }
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    marginBottom: '0.45rem',
                  }}
                >
                  <div className="cert-icon-box" style={{ width: 38, height: 38 }}>
                    <Icon size={18} />
                  </div>
                  <h3>{group.title}</h3>
                </div>
                <p className="skill-group-sub">{group.subtitle}</p>
                <div className="tech-row">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`tag ${group.highlight ? 'tag-accent' : ''}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
