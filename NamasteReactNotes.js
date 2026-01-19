//!----------------EPISODE-01-------------
//  How to print Hello World With HTML
//  How to print Hello World With JavaScript
//  How to print Hello World With React CDN
//  React Element is an Object at end.
//  While rendering it will create an element that browser understands and render on the page.
//?  Ep.04  Create this with React
/*<div id="parent">
    <div id="child">
        <h1>Heading of H1</h1>
    </div>
 </div>
 */
//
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
// What ever written in the root div of the page will be replace by React after rendering but not effect up or down side of that div.

//!----------------EPISODE-02-------------
//  How to create our own create react app from scrach
//  --> npm init
//  package.json file is configration for npm
//  One of the important package in our project is bundler.
//  We can use any of the bundler like Vite, WebPack, Parcel
//  --> npm install -D parcel
//  Tilde sign will update automatically majaor version of that dependency where as caret(^) will update only minor versions.
//  Package lock.json will lock the current version of the dependency but package.json will update their version
//  Node module contain all the codes of the packages. 
//  When a dependency has their own dependency and as go on then its know as TRANSITIVE DEPENDECIES.
//  --> .gitignore /node_modules
//  --> npx parcel index.html 
//  part.02 --> npm i -D vite  npx vite for running
//  installing react in our project for that --- npm install react
//  installing react dom ---- npm i react-dom
//  Now for using react we have to import it as import React from "react"
//  For using import/export we have to change script file as type module.
//?  Parcel
//  Dev Build, Local Server, HMR = Hot Module Replacement(auto refresh changes), It uses file watching algorithm.
//  It does caching for faster buids, image optimization, minification, differential bundling (for supporting older browsers),
//  npx parcel build index.html(for building)
//  We can define browser list in json for which all browsers our app will support.
/// This is how we can create create-react-app from scrach..

//!----------------EPISODE-03-------------
//  Creating script for starting our project in dev mode.
//  After creating script now we will use npm run dev and npm run build.
//  When we use React.createElement then it will just creat an object while rendering it will be converted into HTML element.
//  It was very hard to create element with core react so then after JSX comes in the picture.
//  JSX - HTML like or XML-like syntax
//  Browser does not understand JSX so it will be transpile befor reaches to the JS Engine by vite or parcel(who get done by Babel)
//  JSX ==> React.createElement => ReactElement-JS Object => HTMLElement(render)
//  Multiple line jsx have to wrap in brackets.
//  React Component
//  Class Based Component - Old 
//  Functional Component - New
/**const HeadingComponent = ()=>{
    return 
    <>
     <OtherComponent/>
     <h1>Heading of Funtional Component</h1>
    </>
    }**/
//  It's normal javascript function which return somoe jsx.
//  When put other component in one component it's known as component composition.
//  We can write any javascript code inside jsx with {}.
//  <h1>{total}</h1>
//  JSX prevent if there is any malicious attack.

//!----------------EPISODE-04-------------
//  Creating Food delivery app.
//  Planning of app UI
/** Header
 *  - Logo
 *  - nav-items
 *  Body
 *  - search
 *  - restaurant container
 *    - restaurant-card
 *    - img, name of res, cusine
 *  Footer
 *  - copyright
 *  - links
 *  - address
 * 
 */
//  Pros are normal argument to a function.
//  We have to give unique key if we itrate in React.