import React, {Component} from "react"

class ClassComponent extends Component{
    render() {
        return (
            <div className="card">
                <img src={this.props.image} alt="" />
                <h2>{this.props.title}</h2>
                <p>{this.props.para}</p>

            </div>
        )
    }
}

export default ClassComponent