 
 
 const heading = React.createElement(
    'h1',
     { id: 'heading', xyz: 'abc'}, // creating attributes with the help of react
      "Hello From React");
    const root = ReactDOM.createRoot(document.querySelector("#root"));
    root.render(heading);