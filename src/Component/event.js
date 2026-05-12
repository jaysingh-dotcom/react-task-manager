import React from "react";

class Event extends React.Component {

    constructor() {
        super();

        this.state = {
            message: "jay is here"
        };
    }

    handlesubmit = (e) => {
        e.preventDefault();

        alert("form is submitted");

        this.setState({
            message: "thank u for submitting the form"
        });
    }

    render() {
        return(
            <>
                <h2>{this.state.message}</h2>

                <form onSubmit={this.handlesubmit}>
                    <label>Name</label>
                    <input type="text" />

                    <br /><br />

                    <label>Message</label>
                    <input type="text" />

                    <br /><br />

                    <button type="submit">Submit</button>
                </form>
            </>
        )
    }
}

export default Event;