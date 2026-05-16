import React from "react";

function EligibilityCheck({ age }) {
  if (age > 18) {
    return "Eligible";
  }

  return "Not Eligible";
}

export default function CheckAge({ age = 10 }) {
  return (
    <p>
      You are{" "}
      <strong>
        <EligibilityCheck age={age} />
      </strong>{" "}
      for Voting!
    </p>
  );
}
