import Card from "react-bootstrap/Card";

export function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p>
            Hello! I'm <span className="purple">Mateen Akram</span>, an{" "}
            <span className="purple">AI</span> and{" "}
            <span className="purple">Full Stack Engineer</span>. I build the AI
            in a product and the product around it: model pipelines and agents,
            the APIs and data they run on, and the web and mobile apps people
            use.
            <br />
            <br />
            I hold a <span className="purple">Bachelor of Science in Computer Science</span> from{" "}
            <span className="purple">FAST-NUCES</span> (CGPA 3.16) and currently work as an{" "}
            <span className="purple">Associate Software Engineer</span> at RipeSeed, on
            Motored, a car maintenance app for iOS and Android. Before that I built voice AI and a contract
            analysis RAG system at BitPix Soft, and AI automation at Robx.AI.
            <br />
            <br />
            I like owning a feature from <span className="purple">spec to launch</span>,
            and I work mostly with{" "}
            <span className="purple">Python, TypeScript, Next.js, React, FastAPI, LangGraph, and PostgreSQL</span>.
          </p>
        </blockquote>
      </Card.Body>
    </Card>
  );
}
