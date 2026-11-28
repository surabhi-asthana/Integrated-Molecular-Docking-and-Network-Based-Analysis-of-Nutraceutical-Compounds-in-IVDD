import {
  FlaskConical,
  Dna,
  Workflow,
  Activity,
  Plus,
  Network,
  Gauge,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import StatCard from "../components/StatCard";

const stats = [
  {
    title: "Compounds",
    value: "05",
    description: "Nutraceutical compounds",
    icon: FlaskConical
  },
  {
    title: "Protein Targets",
    value: "10",
    description: "IVDD-associated targets",
    icon: Dna
  }
  ,
  // {
  //   title: "Docking Experiments",
  //   value: "—",
  //   description: "Awaiting result integration",
  //   icon: Workflow
  // },
  // {
  //   title: "Interactions Analysed",
  //   value: "—",
  //   description: "Awaiting interaction analysis",
  //   icon: Activity
  // }
];

const pipeline = [
  ["01", "Compound Selection", "Choose nutraceutical compounds"],
  ["02", "Protein Selection", "Select IVDD-associated targets"],
  ["03", "Molecular Docking", "Run AutoDock Vina"],
  ["04", "Interaction Analysis", "Analyse molecular interactions"],
  ["05", "AI Interpretation", "Generate biological explanations"]
];
const quickLinks = [
  { label: "Explore Compounds", desc: "Structures & ADMET profiles", path: "/compounds", icon: FlaskConical },
  { label: "Protein Targets", desc: "IVDD target catalogue", path: "/targets", icon: Dna },
  { label: "Docking Workspace", desc: "Vina scores & 3D poses", path: "/docking", icon: Workflow },
  { label: "Model Prediction", desc: "Deep-learning pActivity", path: "/model-prediction", icon: Gauge },
  { label: "Protein Interactions", desc: "STRING network & hub genes", path: "/network", icon: Network },
];
export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      <section className="welcome-section">
        <div>
          <p className="eyebrow">RESEARCH OVERVIEW</p>
          <h1>Welcome to your research workspace</h1>
          <p>
            Explore nutraceutical interactions with IVDD-associated
            protein targets through molecular docking and network analysis.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/docking")}
        >
          <Plus size={18} />
          New Docking Study
        </button>
      </section>

      <section className="dashboard-layout">
        {/* LEFT: stat cards on top, pipeline below */}
        <div className="left-col">
          <div className="stats-row">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </div>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Research Pipeline</h3>
                <p>Overview of the analysis workflow</p>
              </div>
            </div>

            <div className="pipeline">
              {pipeline.map(([number, title, description]) => (
                <div className="pipeline-step" key={number}>
                  <span className="step-number">{number}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Quick Access fills the remaining space */}
        <div className="panel quick-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Access</h3>
              <p>Jump straight into your research modules</p>
            </div>
          </div>

          <div className="quick-grid">
            {quickLinks.map(({ label, desc, path, icon: Icon }) => (
              <button key={path} className="quick-tile" onClick={() => navigate(path)}>
                <span className="quick-tile-icon"><Icon size={20} /></span>
                <span className="quick-tile-text">
                  <strong>{label}</strong>
                  <small>{desc}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="footer-note">
        Integrated Molecular Docking and Network-Based Analysis
        <span>Research platform · IVDD</span>
      </div>

    </div>
  );
}