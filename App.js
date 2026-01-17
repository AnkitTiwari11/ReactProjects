//  <div id = "parent">
//     <div id = "child1">
//         <h1>This is heading 1</h1>
//         <h2>This is heading 2</h2>
//     </div>
//     <div id = "child2">
//         <h1>This is heading 1</h1>
//         <h2>This is heading 2</h2>
//     </div>
// </div> 

// const heading = React.createElement("h1", {id: "heading"}, "Hello World from React!");
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

const heading = React.createElement("div", {id : "parent"}, [
    React.createElement("div", {id: "child"}, [
        React.createElement("h1", {}, "I am in h1 tag"),
        React.createElement("h2", {}, "I am in h2 tag"),
    ]),
    React.createElement("div", {id: "child2"}, [
        React.createElement("h1", {}, "I am in h1 tag"),
        React.createElement("h2", {}, "I am in h2 tag"),
    ])
])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);