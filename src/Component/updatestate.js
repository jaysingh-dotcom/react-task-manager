import React from "react";

class ArrayState extends React.Component {
    constructor() {
        super();

        this.state = {
            countries: ["India", "USA", "UK"]
        };
    }

    componentDidMount() {
        setTimeout(() => {
            this.setState({
                countries: ["India", "USA", "UK", "France", "Pakistan"]
            });
        }, 5000);
    }

    render() {
        return (
            <>
                {
                    this.state.countries.map((c, index) => (
                        <h2 key={index}>{c}</h2>
                    ))
                    
                }
                <button onClick={this.changeCountries}>
                    Change State
                </button>
            </>
            
        );
         
    }
}

export default ArrayState;