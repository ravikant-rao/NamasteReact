import React from "react";
import ReactDOM from "react-dom/client"

const elem = <span>React Element</span>

const Main = ()=>(
    <h1>This is main Heading</h1>
)
const title = (
    <h1 className="head">
        {elem}<br/>
        Namaste React Using JSX
    </h1>
);

const HeadingComponent = ()=>(
    <div id="container">
        {title}
        <Main></Main>
        <Main/>
        {Main()}
        <h1 className="heading">Namaste React Functional Component</h1>
    </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent/>);