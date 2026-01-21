import { Component } from "react";

class ComponentLifeCycle extends Component {
    //*contractor (first call)
    //*componentDidMount //this after render (third call)
    //*componentDidUpdate
    //*componentWillUnmount
    //*render  (Second call )
    //*useEffect(()=>{},[]);
    constructor() {
        //*first run 
        super();
        console.log("constructor");
    }
    componentDidMount() {
        //*when component is ready  third 
        console.log("componentDidMount");
    }
    componentDidUpdate(prevProps, prevState) {
        //*when update or state is changed
    }
    componentWillUnmount() {
        //*when component is destroyed
    }
    static getDerivedStateFromProps() {
        //*method is called right before rendering the element(s) in the DOM.
    }
    render() {
        //*second run 
        return (
            <h1> life cycle</h1 >
        );
    }
}
export default ComponentLifeCycle;