import React from 'react';

class State extends React.Component {

    constructor() {
        super();

        this.state = {
            message: "welcome to pes university"
        };
    }

    handleclick = () => {
        this.setState({
            message: "and how is it going...? hahahaha"
        });
    }

    render() {
        return (
            <>
                <h1>{this.state.message}</h1>

                <button onClick={this.handleclick}>
                    change text
                </button>
            </>
        );
    }
}

export default State;