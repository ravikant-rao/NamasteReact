 
 
 
 
 //? Q1. Create this with React 
 /*<div id="parent">
    <div id="child">
        <h1>Heading of H1</h1>
    </div>
 </div>
 */

 /*const parent = React.createElement(
  "div",
   {id: "parent"},
  React.createElement(
    "div",
    {id: "child"},
  React.createElement(
    'h1',
    {},
    "Heading of H1"
  )))
 
const root = ReactDOM.createRoot(document.querySelector("#root"));
 root.render(parent);

*/


 //? Q2. Create this with React 
 /*<div id="parent">
    <div id="child1">
        <h1>Heading of H1</h1>
    </div>
    <div id="child2">
        <h1>Heading of H1</h1>
    </div>
 </div>
 */

 const parent2 = React.createElement(
  'div',
{id: 'parent2'},
[React.createElement('div',{id: 'child'},React.createElement('h1',{},'Heading of child 1')),
 React.createElement('div',{id: 'child2'},React.createElement('h1',{},'Heading of child 2'))
])

const root = ReactDOM.createRoot(document.querySelector("#root"));
 root.render(parent2);