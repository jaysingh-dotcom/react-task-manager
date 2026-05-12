import React from 'react';

class Child2 extends React.Component {
    render() {
        return (
            <>
                <table border="1">
                    <th>
                        <tr>
                            <th>Toys Name</th>
                        </tr>
                    </th>
                        {
                            this.props.toys.map((t, index) => {
                                return (
                                    <tr key={index}>
                                        <td>{t}</td>
                                    </tr>
                                );
                            })
                        }
                </table>
            </>
        );
    }
}

export default Child2;