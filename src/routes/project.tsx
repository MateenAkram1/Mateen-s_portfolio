import { Particle } from "@/components/Particle";
import { ProjectCard, type ProjectCardProps } from "@/components/ProjectCard";
import { createFileRoute } from "@tanstack/react-router";
import { Col, Container, Row } from "react-bootstrap";
import credibleai from "@/assets/projects/credibleai.svg";
import accountflow from "@/assets/projects/accountflow.svg";
import motored from "@/assets/projects/motored.svg";
import flow9 from "@/assets/projects/flow9.svg";
import contractAnalysis from "@/assets/projects/contract-analysis.svg";
import meetingCopilot from "@/assets/projects/meeting-copilot.svg";
import talkbase from "@/assets/projects/talkbase.webp";
import mobicrash from "@/assets/projects/mobicrash.webp";
import stayverse from "@/assets/projects/stayverse.webp";
import AiDoc from "@/assets/projects/Ai_doc.webp";
import words from "@/assets/projects/Words.webp";
import casa from "@/assets/projects/CasaConnect.webp";
import logo from "@/assets/logo.webp";
import Mnist from "@/assets/projects/MNist.webp";
import sehat from "@/assets/projects/SehatSathi.webp";
import undead from "@/assets/projects/undead.webp";

export const Route = createFileRoute("/project")({
  component: RouteComponent,
});

const featured: ProjectCardProps[] = [
  {
    imgPath: talkbase,
    title: "Talkbase",
    description:
      "AI voice calling platform for inbound and outbound calls, where a chain of agents greets the caller, takes details, negotiates, and books. Built with LiveKit Agents, Twilio, FastAPI, and Next.js.",
  },
  {
    imgPath: mobicrash,
    title: "MobiCrash",
    description:
      "AI-based traffic monitoring system using Safe City camera feeds to detect mobile phone usage while driving and automatically generate challans and authority alerts. Built with Python, YOLO, FastAPI, Next.js, and Twilio.",
  },
  {
    imgPath: flow9,
    title: "Flow9 Voice Agents",
    description:
      "Multi-tenant phone agents for restaurants. Each restaurant creates its own agent, which searches the menu and places orders in the POS through tool calls, with prices and VAT resolved on the server. Built with Pipecat, Python, Node.js, PostgreSQL, and React.",
  },
  {
    imgPath: credibleai,
    title: "CredibleAI",
    description:
      "AI social media manager for contractors. It turns local weather and news into on-brand posts and publishes approved ones to Facebook and Instagram through the Meta Graph API. I reworked its multi-model post generation pipeline. Built with Next.js, TypeScript, PostgreSQL, Stripe, and Playwright.",
    links: [{ label: "Website", href: "https://thecredibleai.com" }],
  },
  {
    imgPath: accountflow,
    title: "AccountFlow",
    description:
      "An agent that turns a client call into emails, CRM updates, and tickets. It flags out-of-scope requests and waits for human approval before anything runs in Gmail, HubSpot, or Jira. Built with LangGraph, FastAPI, Next.js, and Deepgram, with a 12-case eval suite.",
    ghLink: "https://github.com/MateenAkram1/AccountFlow",
    demoLink: "https://accountflow-web.vercel.app",
  },
  {
    imgPath: meetingCopilot,
    title: "Meeting Copilot",
    description:
      "Desktop overlay that transcribes a call live and streams talking points token by token, with a screen-reading hotkey and a saved history. Built with Electron, React, TypeScript, Deepgram, and SQLite.",
  },
  {
    imgPath: contractAnalysis,
    title: "Contract Analysis",
    description:
      "RAG system that checks contracts against a list of bid requirements and reports the evidence, reasoning, and confidence for each one. Built with LangGraph, Qdrant, and Python.",
  },
  {
    imgPath: motored,
    title: "Motored",
    description:
      "Maintenance log for cars, motorbikes, and scooters on iOS and Android, with service history, running costs, reminders by mileage or date, and offline use. Built with a small team at RipeSeed using React Native, Expo, TypeScript, and SQLite.",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/motored-car-maintenance-log/id6804221264",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=io.ripeseed.motoredapp",
      },
    ],
  },
  {
    imgPath: stayverse,
    title: "StayVerse",
    description:
      "Airbnb-style hotel booking and management platform with AI-based recommendations, analytics dashboards, authentication, and dynamic booking workflows. Built with React.js, Node.js, Express.js, and MongoDB.",
    ghLink: "https://github.com/MateenAkram1/StayVerse",
  },
  {
    imgPath: AiDoc,
    title: "CuraSense",
    description:
      "AI healthcare assistant supporting image and voice-based disease prediction with precaution recommendations and text/audio responses. Built with Python, Gradio, and the Groq API.",
    ghLink: "https://github.com/MateenAkram1/Ai-Doctor-With-Voice-Vision",
  },
  {
    imgPath: words,
    title: "ChatBot Generator",
    description:
      "Customizable AI chatbot generation system capable of building domain-specific conversational assistants from user-provided data. Built with Python, React.js, and Tailwind CSS.",
  },
  {
    imgPath: words,
    title: "Next Word Prediction",
    description:
      "Deep learning-based next-word prediction model using LSTM neural networks for sequence generation and NLP tasks. Built with Python and TensorFlow.",
    ghLink: "https://github.com/MateenAkram1/Words-Completion-Using-RNN",
  },
  {
    imgPath: casa,
    title: "CasaConnect",
    description:
      "Real estate Android application with property listings, booking systems, authentication, search functionality, and Firebase realtime database integration. Built with Kotlin and Firebase.",
    ghLink: "https://github.com/MateenAkram1/CasaConnect",
  },
  {
    imgPath: logo,
    title: "Professional Portfolio",
    description:
      "This website: a responsive portfolio and resume site. Built with React, TypeScript, Vite, TanStack Router, and React Bootstrap.",
    ghLink: "https://github.com/MateenAkram1/Mateen-s_portfolio",
  },
];

const earlier: ProjectCardProps[] = [
  {
    imgPath: Mnist,
    title: "MNIST CNN Model",
    description:
      "Convolutional Neural Network for classifying handwritten digits from the MNIST dataset, demonstrating deep learning for image recognition.",
    ghLink:
      "https://github.com/MateenAkram1/Hand-Written-digits-Regcognition-with-MNIST-Model",
  },
  {
    imgPath: sehat,
    title: "Sehat Sathi",
    description:
      "Healthcare app helping users find nearby hospitals and clinics with doctor availability information.",
    ghLink: "https://github.com/MateenAkram1/Health-Care-System",
  },
  {
    imgPath: undead,
    title: "Undead",
    description:
      "Zombie survival game built with Unity featuring a 3D environment where players fight zombies to survive as long as possible.",
  },
];

function ProjectGrid({ projects }: { projects: ProjectCardProps[] }) {
  return (
    <Row className="project-row">
      {projects.map((project) => (
        <Col md={4} className="project-card" key={project.title}>
          <ProjectCard {...project} />
        </Col>
      ))}
    </Row>
  );
}

function RouteComponent() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Featured <strong className="purple">Projects</strong>
        </h1>
        <p className="white-text">
          AI-powered platforms, full-stack applications, and automation systems
          I have designed and built in production and personal work.
        </p>
        <ProjectGrid projects={featured} />

        <h1 className="project-heading project-heading-spaced">
          Earlier <strong className="purple">Projects</strong>
        </h1>
        <p className="white-text">
          Academic and side projects from my learning journey in AI, games, and
          mobile development.
        </p>
        <ProjectGrid projects={earlier} />
      </Container>
    </Container>
  );
}
