import './ProjectList.css'

export function ProjectList({ projects }) {
    return (
        <div className="project-list">
            {projects.map(
                (project) => <img key={project.key} src={project.img} alt="" />
            )}
        </div>
    )
}