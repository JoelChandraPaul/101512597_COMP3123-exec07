import React, { Component } from "react";
import logo from "./logo.svg"; // Default React logo
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      course: "Fullstack Development - I",
      lab: "React JS Programming Week09 Lab exercise",
      studentId: "101512597",
      studentName: "Joel Chandra Paul",
      college: "George Brown College, Toronto",
    };
  }

  render() {
    return (
      <div className="App">
        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <h2>Welcome to {this.state.course}</h2>
          <h3>{this.state.lab}</h3>
          <p>{this.state.studentId}</p>
          <p>{this.state.studentName}</p>
          <p>{this.state.college}</p>
        </header>
      </div>
    );
  }
}

export default App;
