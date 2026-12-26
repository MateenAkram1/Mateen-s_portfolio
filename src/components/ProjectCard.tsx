import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";

export interface ProjectCardProps {
  imgPath: string;
  title: string;
  description: string;
  ghLink?: string;
  demoLink?: string;
  /** Any other places to see the project, such as a product site or a store page. */
  links?: { label: string; href: string }[];
}

export function ProjectCard(props: ProjectCardProps) {
  const buttons = [
    ...(props.ghLink
      ? [{ label: "GitHub", href: props.ghLink, icon: <BsGithub /> }]
      : []),
    ...(props.demoLink
      ? [{ label: "Demo", href: props.demoLink, icon: <CgWebsite /> }]
      : []),
    ...(props.links ?? []).map((link) => ({ ...link, icon: <CgWebsite /> })),
  ];

  return (
    <Card className="project-card-view">
      <Card.Img variant="top" src={props.imgPath} alt={props.title} />
      <Card.Body>
        <Card.Title>{props.title}</Card.Title>
        <Card.Text className="project-card-text">{props.description}</Card.Text>
        {buttons.map((button, index) => (
          <Button
            key={button.href}
            variant="primary"
            href={button.href}
            target="_blank"
            rel="noreferrer"
            className={index > 0 ? "project-card-button" : undefined}
          >
            {button.icon} &nbsp;{button.label}
          </Button>
        ))}
      </Card.Body>
    </Card>
  );
}
