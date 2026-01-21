import { Component } from "react";

class LifeCycle extends Component {
    constructor(props) {
        console.log('constructing')
        super(props);
        this.state = {
            counter: 0
        }
        this.increment = () => {
            console.log('increment')
            this.setState(
                { counter: this.state.counter + 1 }
            )
        }

        this.decrement = () => {
            console.log('decrement')

            this.setState(
                { counter: this.state.counter - 1 }
            )
        }

    }
    componentDidMount() {
        console.log('componentDidMount')
        console.log('-----------------')

    }
    render() {
        console.log('render')
        return (
            <div>
                <h1>Counter {this.state.counter}</h1>
                <button onClick={this.increment}>increment</button>
                <button onClick={this.decrement}>decrement</button>
            </div>
        );
    }
    componentDidUpdate(prevProps, prevState, snapShot) {
        console.log('componentDidUpdate')
    }
}
export default LifeCycle;
