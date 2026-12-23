interface ProjectItemProps {
  title: string;
  description?: string;
  href?: string;
  image?: string | null;
  date?: string;
}

// Used for both projects and the public apps from Manage -> Apps.
const ProjectItem = ({ title, description, href, image, date }: ProjectItemProps) => (
  <article className="project">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {image && <img src={image} alt="" />}
    <h2>{href ? <a href={href}>{title}</a> : title}</h2>
    {date && <time>{date}</time>}
    {description && <p>{description}</p>}
  </article>
);

export default ProjectItem;
