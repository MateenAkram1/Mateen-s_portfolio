import type { IconType } from "react-icons";
import { Col, Row } from "react-bootstrap";
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiCplusplus,
  SiOpenai,
  SiAnthropic,
  SiGooglegemini,
  SiLangchain,
  SiPytorch,
  SiTensorflow,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiExpo,
  SiElectron,
  SiPostgresql,
  SiMongodb,
  SiSqlite,
  SiFirebase,
  SiTwilio,
  SiStripe,
  SiDocker,
  SiAmazonwebservices,
  SiGithubactions,
  SiVercel,
  SiGit,
} from "react-icons/si";

const skills: { label: string; Icon: IconType }[] = [
  { label: "Python", Icon: SiPython },
  { label: "TypeScript", Icon: SiTypescript },
  { label: "JavaScript", Icon: SiJavascript },
  { label: "C++", Icon: SiCplusplus },
  { label: "OpenAI", Icon: SiOpenai },
  { label: "Anthropic", Icon: SiAnthropic },
  { label: "Gemini", Icon: SiGooglegemini },
  { label: "LangGraph", Icon: SiLangchain },
  { label: "PyTorch", Icon: SiPytorch },
  { label: "TensorFlow", Icon: SiTensorflow },
  { label: "React", Icon: SiReact },
  { label: "Next.js", Icon: SiNextdotjs },
  { label: "Tailwind CSS", Icon: SiTailwindcss },
  { label: "Node.js", Icon: SiNodedotjs },
  { label: "Express.js", Icon: SiExpress },
  { label: "FastAPI", Icon: SiFastapi },
  { label: "React Native", Icon: SiReact },
  { label: "Expo", Icon: SiExpo },
  { label: "Electron", Icon: SiElectron },
  { label: "PostgreSQL", Icon: SiPostgresql },
  { label: "MongoDB", Icon: SiMongodb },
  { label: "SQLite", Icon: SiSqlite },
  { label: "Firebase", Icon: SiFirebase },
  { label: "Twilio", Icon: SiTwilio },
  { label: "Stripe", Icon: SiStripe },
  { label: "Docker", Icon: SiDocker },
  { label: "AWS", Icon: SiAmazonwebservices },
  { label: "GitHub Actions", Icon: SiGithubactions },
  { label: "Vercel", Icon: SiVercel },
  { label: "Git", Icon: SiGit },
];

export function Techstack() {
  return (
    <Row className="skillset-row">
      {skills.map(({ label, Icon }) => (
        <Col xs={4} md={2} className="tech-icons" key={label}>
          <span className="tech-label">{label}</span>
          <Icon title={label} />
        </Col>
      ))}
    </Row>
  );
}
