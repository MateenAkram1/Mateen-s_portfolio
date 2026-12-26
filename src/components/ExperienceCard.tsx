import Card from "react-bootstrap/Card";
import { Col, Row } from "react-bootstrap";

const experiences = [
  {
    role: "Associate Software Engineer",
    company: "RipeSeed",
    location: "Lahore, Pakistan",
    period: "Sep 2026 – Present",
    highlights: [
      "Build Motored, a car maintenance app for iOS and Android, with a small team using React Native, Expo, TypeScript, and SQLite.",
      "Reworked a multi-model content pipeline across OpenAI, Anthropic, and Gemini: per-step model routing, template mixing, and AI image generation, with posts composed as HTML and rendered to images with Playwright.",
      "Improved AI cost reporting and failure handling, and hardened onboarding scraping, uploads, and the mobile UI. This and the pipeline are part of CredibleAI, a social media manager built with Next.js, PostgreSQL, and Stripe.",
    ],
  },
  {
    role: "Software Engineer",
    company: "BitPix Soft",
    location: "Lahore, Pakistan",
    period: "Jul 2025 – Sep 2026",
    highlights: [
      "Built Talkbase, an AI voice calling platform where a chain of agents greets the caller, takes details, negotiates, and books, using LiveKit Agents, Twilio, FastAPI, and Next.js.",
      "Built a contract analysis RAG system with LangGraph and Qdrant that checks contracts against bid requirements and reports the evidence, reasoning, and confidence for each one.",
      "Designed and integrated REST APIs and real-time communication systems while following Agile software development methodologies.",
    ],
  },
  {
    role: "AI & Automation Engineer",
    company: "Robx.AI",
    location: "Remote",
    period: "Apr 2025 – Jun 2025",
    highlights: [
      "Built an AI-powered customer support chatbot using OpenAI APIs, n8n, Docker, SMTP automation, and workflow orchestration tools.",
      "Implemented Facebook Marketplace automation pipelines and intelligent process automation workflows for business operations.",
      "Optimized automation processes and integrated AI-based conversational systems for customer engagement.",
    ],
  },
];

export function ExperienceCard() {
  return (
    <Row className="experience-row">
      {experiences.map((exp) => (
        <Col md={6} key={`${exp.company}-${exp.role}`} className="experience-col">
          <Card className="experience-card-view">
            <Card.Body>
              <div className="experience-header">
                <h3 className="experience-role">{exp.role}</h3>
                <span className="experience-period purple">{exp.period}</span>
              </div>
              <p className="experience-company">
                <span className="purple">{exp.company}</span>
                {" · "}
                {exp.location}
              </p>
              <ul className="experience-highlights">
                {exp.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
