// import React from "react";

// class Classapp extends React.Component{
//     render(){
//         return(
//             <div>
//                 <Student name="World"/>
//             </div>
//         )
//     }
// }

// class Student extends React.Component{
//     render(){
//         return(
//             <h1>Hello {this.props.name}</h1>
//         )
//     }
// }
// export default Classapp;

//super(props)

// class Classapp extends React.Component{
//     render(){
//         return(
//             <div>
//                 <Student name="World"/>
//             </div>
//         )
//     }
// }
// class Student extends React.Component{
//     constructor(props){
//         super(props)
//     }
//     render(){
//         return(
//             <div>
//                 <h1>Hello {this.props.name}</h1>
//             </div>
//         )
//     }
// }
// export default Classapp;



 
// import React from "react";

// class Classapp extends React.Component {
//   state = {
//     show: true
//   };

//   toggleCounter = () => {
//     this.setState({
//       show: !this.state.show
//     });
//   };

//   render() {
//     return (
//       <div>
//         <h1>Class Component Practice</h1>

//         <button onClick={this.toggleCounter}>
//           Show / Hide Counter
//         </button>

//         {this.state.show && <Counter />}
//       </div>
//     );
//   }
// }

// class Counter extends React.Component {
//   state = {
//     count: 0
//   };

//   componentDidMount() {
//     console.log("Component Mounted");
//   }

//   componentDidUpdate() {
//     console.log("Component Updated");
//   }

//   componentWillUnmount() {
//     console.log("Component Removed");
//   }

//   increase = () => {
//     this.setState((prevState) => ({
//       count: prevState.count + 1
//     }));
//   };

//   decrease = () => {
//     this.setState((prevState) => ({
//       count: prevState.count - 1
//     }));
//   };

//   reset = () => {
//     this.setState({
//       count: 0
//     });
//   };

//   render() {
//     return (
//       <div>
//         <h2>Count: {this.state.count}</h2>

//         <button onClick={this.increase}>Increase</button>

//         <button onClick={this.decrease}>Decrease</button>

//         <button onClick={this.reset}>Reset</button>
//       </div>
//     );
//   }
// }

// export default Classapp;

import React from "react";

class Classapp extends React.Component {
    render(){
        return(

            <div>
                <h1>List of students and their department</h1>
                <Students name="John" department="IT" age={45}/>
                <Students name="John" department="IT" age={45}/>
                <Students name="John" department="IT" age={45}/>
                <Students name="John" department="IT" age={45}/>
                <Students name="John" department="IT" age={45}/>
            </div>
        )
    }
}
class Students extends React.Component{
    constructor(props, age){
        super(props)
        this.age = age;
    }
    render(){
        return(
            <div>
                <h5>Name: {this.props.name}-----Department: {this.props.department}----Age={this.props.age}</h5>
                
            </div>
        )
    }
}
export default Classapp;