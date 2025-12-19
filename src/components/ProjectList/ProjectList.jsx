import './ProjectList.css'

export function ProjectList({ projects }) {
    return (
        <div className="project-list">
            {projects.map(project => <img src={project.img} alt="" />
            )}
        </div>
    )
}