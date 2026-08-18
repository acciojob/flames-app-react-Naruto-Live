import React, { useState } from "react";
import "./App.css";

function App() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [answer, setAnswer] = useState("");

  const calculateRelationship = () => {
    if (name1.trim() === "" || name2.trim() === "") {
      setAnswer("Please Enter valid input");
      return;
    }

    let first = name1.split("");
    let second = name2.split("");

    // Remove common characters, one occurrence at a time
    for (let i = 0; i < first.length; i++) {
      const index = second.indexOf(first[i]);

      if (index !== -1) {
        first.splice(i, 1);
        second.splice(index, 1);
        i--;
      }
    }

    const count = (first.length + second.length) % 6;

    const relationships = {
      1: "Friends",
      2: "Love",
      3: "Affection",
      4: "Marriage",
      5: "Enemy",
      0: "Siblings",
    };

    setAnswer(relationships[count]);
  };

  const clear = () => {
    setName1("");
    setName2("");
    setAnswer("");
  };

  return (
    <div>
      <input
        data-testid="input1"
        name="name1"
        value={name1}
        onChange={(e) => setName1(e.target.value)}
      />

      <input
        data-testid="input2"
        name="name2"
        value={name2}
        onChange={(e) => setName2(e.target.value)}
      />

      <button
        data-testid="calculate_relationship"
        name="calculate_relationship"
        onClick={calculateRelationship}
      >
        Calculate Relationship
      </button>

      <button
        data-testid="clear"
        name="clear"
        onClick={clear}
      >
        Clear
      </button>

      <h3 data-testid="answer">
        {answer}
      </h3>
    </div>
  );
}

export default App;