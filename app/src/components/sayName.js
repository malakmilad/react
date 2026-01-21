import PropTypes from 'prop-types';
import React, { Component } from 'react';
import Form from './Form';
//*class based component
class SayName extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div>
                <Form />
                <h1>{this.props.name}</h1>
                <ul>
                    {this.props.list.map((li, index) => (
                        <li key={index}>{li}</li>
                    ))}
                </ul>
            </div>
        );
    }
}

SayName.propTypes = {
    name: PropTypes.string.isRequired,
    list: PropTypes.arrayOf(PropTypes.index).isRequired
};

SayName.defaultProps = {
    name: 'malak',
    list: ['malak', 'ahmed', 'sara'],
};


export default SayName;
