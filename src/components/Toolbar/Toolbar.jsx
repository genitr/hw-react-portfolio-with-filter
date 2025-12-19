import './Toolbar.css'
export function Toolbar({ filters, selected, onSelectFilter }) {
    
    return (
        <div className="project-toolbar">
            {filters.map(category => 
                <button 
                    key={category}
                    className={`project-toolbar__button ${selected === category ? 'active' : ''}`}
                    onClick={() => onSelectFilter(category)}
                >
                    {category}
                </button>
            )}
        </div>
    )
}