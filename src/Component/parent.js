import React from 'react';
import Child1 from './Child1';
import Child2 from './Child2';

class Parent extends React.Component {
    constructor() {
        super();

        this.state = {
            toys: ['car', 'doll', 'ball']
        };
    }

    render() {
        return (
            <>
                <Child1 toys={this.state.toys} />
                <Child2 toys={this.state.toys} />
            </>
        );
    }
}

export default Parent;