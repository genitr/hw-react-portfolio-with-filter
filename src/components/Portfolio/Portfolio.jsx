import { Component } from "react";
import { ProjectList } from "../ProjectList/ProjectList";
import { Toolbar } from "../Toolbar/Toolbar";
import { data } from "../../db/db";


data.forEach((_, index) => {
    data[index].key = index + "-" + data[index].category;
})

export class Portfolio extends Component {
    state = {
        selected: "All"
    }

    handleSelectFilter = (category) => {
        this.setState({ selected: category });
    }

    getFilteredProjects() {
        if (this.state.selected === "All") {
            return data;
        }
        return data.filter(project => project.category === this.state.selected);
    }

    render() {
        return (
            <>
            <Toolbar 
                filters={["All", "Websites", "Flayers", "Business Cards"]} 
                selected={this.state.selected} 
                onSelectFilter={this.handleSelectFilter}
            />
            <ProjectList projects={this.getFilteredProjects()} />
            </>
        )
    }
}