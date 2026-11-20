import type { Metadata } from "next";
import { ResourceShell } from "../resource-components";
import content from "../../content/projects.json";
import "./projects.css";

export const metadata: Metadata = {
  title: "Individual probability projects | Chance, Data, and Decisions",
  description: "Nine individual probability projects, suitable datasets, deliverables, and grading rubrics. Choose ML, classical inference, simulation, or data collection.",
};

export default function ProjectsPage() {
  return <ResourceShell current="projects">
    <header className="resource-hero projects-hero"><div>
      <h1>Probability projects</h1>
      <p className="resource-lede">Choose a question. Explain the randomness. Make a conclusion you can defend.</p>
      <p className="projects-intro">Individual work, with nine routes through machine learning, classical inference, simulation, and data collection. A simple model or a well-supported null result can earn full marks.</p>
      <div className="project-downloads">
        <a href="/projects/probability-project-guide.pdf" download>Project guide <span>PDF · 8 pages</span></a>
        <a href="/projects/probability-project-rubrics.pdf" download>Grading rubrics <span>PDF · 3 pages</span></a>
      </div>
    </div></header>
    <div className="projects-body">
      <nav className="project-jumps" aria-label="Project page sections">
        <a href="#choices">Choose a project</a><a href="#requirements">Requirements</a><a href="#grading">Milestones & grading</a><a href="#datasets">Datasets</a>
      </nav>
      <section id="choices" className="project-section">
        <h2>Nine questions to explore</h2>
        <p className="project-prose">A, B, and F are good starting choices. C and E suit students comfortable with elementary regression; D needs care with time dependence. G and I offer substantial work with little ML, while H emphasizes simulation. Another topic is welcome with an equally substantial, feasible proposal.</p>
        <div className="project-list">{content.projects.map(project => <article id={`project-${project.id}`} className="project-choice" key={project.id}>
          <h3><span>{project.id.toUpperCase()}.</span> {project.title}</h3>
          <p className="project-area">{project.area}</p>
          <p>{project.question}</p>
          <p className="project-data"><strong>Data:</strong> {project.data} {project.dataset && <a href={`#data-${project.dataset}`}>Get this dataset</a>}</p>
          <details><summary>Plan, mathematics, and pitfalls</summary><div>
            <p><strong>Analysis plan.</strong> {project.plan}</p>
            <p><strong>Probability requirement.</strong> {project.math}</p>
            <p><strong>Watch for.</strong> {project.caution}</p>
          </div></details>
        </article>)}</div>
      </section>
      <section id="requirements" className="project-section">
        <h2>What every project must contain</h2>
        <ol className="project-requirements">
          <li><strong>One primary question and target.</strong> Define the observational unit, population or generating model, and parameter, probability, or prediction risk.</li>
          <li><strong>An auditable analysis.</strong> Document sampling, missing values, duplicates, exclusions, and which data were used for exploration, fitting, validation, and final evaluation.</li>
          <li><strong>Mathematics you can explain.</strong> Derive a useful formula or justify a procedure, then work a small example by hand.</li>
          <li><strong>Uncertainty and criticism.</strong> Include a justified uncertainty analysis, an informative visual, and a sensitivity check. A prediction project need not manufacture a null test.</li>
        </ol>
        <div className="project-prose"><p>For ML, a constant baseline and at most two simple model families are ample. No GPU or paid service is required. Choose a language you know; reproducible spreadsheets work for suitable non-ML projects.</p>
        <p>Keep final test data untouched. Fit preprocessing and choose thresholds using training/validation data. A 60/20/20 split is a suggested starting point for approximately independent rows. Keep repeated units and duplicate predictors together; use chronological splits for forecasting. Cross-validation fold scores are not independent observations for an ordinary t-test.</p>
        <p>Read <a href="/course-packet.pdf#nameddest=chapter.11">Chapter 11 on hypothesis testing</a> and <a href="/course-packet.pdf#nameddest=chapter.12">Chapter 12 on Student’s t and chi-square methods</a> for assumptions, worked examples, and exercises.</p></div>
      </section>
      <section id="grading" className="project-section">
        <h2>Milestones and grading</h2>
        <p className="project-prose">The proposed rubric totals 100 points per project. Page limits, presentation length, and the four-week schedule below are suggestions. Your instructor will confirm deadlines, the number of projects, and their weights in the course grade.</p>
        <dl className="project-stages">{content.stages.map(stage => <div key={stage.name}>
          <dt>{stage.name} <span>{stage.points} points</span></dt>
          <dd><p>{stage.deliverable}</p><p>{stage.criteria}</p></dd>
        </div>)}</dl>
        <div className="project-prose"><p>A suggested schedule is proposal in week 1, checkpoint in week 2, and report and oral explanation in week 4. Concise work can receive full credit; do not pad a report.</p>
        <p>Submit code or a formula-bearing spreadsheet, reproduction instructions, data source/version/retrieval date, transformations, package versions and seeds where relevant, and a short description of assistance and sources used. Cite reused material and be ready to explain every step. The instructor’s course policy determines permitted assistance.</p>
        <p><strong>High accuracy and small p-values are not grading criteria.</strong> Statistical reasoning, validity, uncertainty, reproducibility, and explanation determine the score. The <a href="/projects/probability-project-rubrics.pdf">full analytic rubric</a> gives performance bands, oral prompts, and the score sheet.</p></div>
      </section>
      <section id="datasets" className="project-section">
        <h2>Datasets you can inspect</h2>
        <p className="project-prose">These exact OpenML IDs and versions were checked on {content.verifiedOn}. Counts are before exclusions. Pin the version, audit the actual file, and follow the original source’s citation and license terms. A schema check does not establish independent sampling or representativeness.</p>
        <div className="project-datasets">{content.datasets.map(data => <article id={`data-${data.id}`} key={data.id}>
          <h3>{data.name}</h3><p className="dataset-size">{data.size}</p>
          <p><strong>Target:</strong> <code>{data.target}</code></p><p>{data.note}</p>
          <p className="dataset-links"><a href={`https://www.openml.org/d/${data.openml}`}>OpenML {data.openml} · version {data.version}</a><a href={data.original}>{data.sourceName}</a></p>
        </article>)}</div>
        <p className="project-prose">The <a href="/projects/dataset-manifest.json" download>dataset manifest</a> records checked schemas, missing-value details, download URLs, and checksums. Save an unmodified raw copy of your chosen data. Projects H and I use simulation or your own observations instead.</p>
      </section>
    </div>
  </ResourceShell>;
}
