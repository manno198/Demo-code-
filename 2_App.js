// Created this file for keeping the react code seperate

 const heading=React.createElement("h1",{id:"heading"},"Hello World from react");
    // In above  '{}' is used for giving the attributes to a tag .ex- {id:"heading",xyz:"hi",...}
   // React.createElement--> creates an react object for you.So here "heading" is an object.
   // Props--> children + attributes .Ex=children-"hello from react";attribute- "id:heading"
   
   
//    creating nesting html tags in react
    //  ex- <div id="parent">
    //         <div id="child">
    //             <h1>Hi, I am h1 heading</h1>
    //         </div>
    //  </div>
    // then in react you can write it as
    // const parent=React.createElement("div",
    //     {id:"parent"},React.createElement("div",
    //         {id:"child"},React.createElement("h1",{},"Hi, I am h1 tag")
    //     ));
  
   // if there are more than one children then you can create an array of children [ ...,...]
    //    ex-<div id="parent">
    //         <div id="child">
    //             <h1>Hi, I am h1 heading</h1>
    //             <h2>Hi, I am h2 heading</h2>
    //         </div>
    // <div id="child">
    //             <h1>Hi, I am h1 heading</h1>
    //             <h2>Hi, I am h2 heading</h2>
    //         </div>
    //  </div>
    //
    // then u can keep like this for react
    //   const parent=React.createElement("div",
    //     {id:"parent"},[
    //      React.createElement("div",{id:"child"},[
    //      React.createElement("h1",{},"Hi, I am h1 tag"),
    //      React.createElement("h2",{},"Hi, I am h2 tag"),
    //      ]),
    //      React.createElement("div",{id:"child"},[
    //      React.createElement("h1",{},"Hi, I am h1 tag"),
    //      React.createElement("h2",{},"Hi, I am h2 tag"),
    //      ]),
    //     ]);

    

      
    // the react codes goes on becoming more complex and less readable if there are multiple children .
    //So we use the "JSX" to write the react code which make our react code easier to write and understand .
    const root=ReactDOM.createRoot(document.getElementById("root"));
    root.render(heading);