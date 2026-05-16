import React from "react";

function UserCard({ children }) {
  return <div className="card">{children}</div>;
}

export default function SayHello({ name, age = 20, role, company }) {
  return (
    <UserCard>
      <h1>Name: {name}!</h1>
      <h2>Age: {age}</h2>
      <h2>Role: {role}</h2>
      <h2>Company: {company}</h2>
    </UserCard>
  );
}
