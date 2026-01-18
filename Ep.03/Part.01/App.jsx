import React from "react";
import ReactDOM from "react-dom/client"

// React.createElement => Object => HTMLElement(render);

const heading = React.createElement(
    "h1",
    {},
    "Namaste React"
);

//  JSX
    const jsxHeading = <h1>Namaste React using JSX</h1>
    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(jsxHeading)

// How write JSX
    const jsxHeading2 = (
        <h1 className="heading">
            Namaste React using JsX
        </h1>
    )


//? React Functional Component

    const TitleComponent = ()=>{
        return <h1>Namaste React Functional Component</h1>
    }

    const HeadingAsArrow = ()=> <h1>Hello from arrow component</h1>
    
    const HeadingComponent2 = ()=>(
        <>
        <TitleComponent/>
        <h1>We can write like this also without return</h1>
        </>
    );

    root.render(<HeadingComponent2/>);