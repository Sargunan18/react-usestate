import { Component } from "react";

//class based components
export default class Sample extends Component{
    render(){
        return(
            <div>
                <h1>welcom on the page</h1>
                <h1>this is react ja</h1>
            </div>
        )
    }
}

export class Sample2 extends Component{
    render(){
        return(
            <div>
                <h1>today topic is components </h1>
                <h1>two types</h1>
                <ul>
                    <li>class based</li>
                    <li>function based</li>
                </ul>
            </div>
        )
    }
}
