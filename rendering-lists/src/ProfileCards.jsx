import React, { use } from "react";

const GetProfileCards = () => {
  const userInfo = [
    {
      id: 0,
      userName: "Shreya D",
      salary: 650000,
    },
    {
      id: 12,
      userName: "John Dow",
      salary: 500000,
    },
    {
      id: 18,
      userName: "Anushka D",
      salary: 250000,
    },
    {
      id: 24,
      userName: "Omkar R",
      salary: 150000,
    },
    {
      id: 30,
      userName: "Kaira D",
      salary: 250000,
    },
    {
      id: 44,
      userName: "Radha D",
      salary: 650000,
    },
    {
      id: 51,
      userName: "Shraddha D",
      salary: 50000,
    },
    {
      id: 65,
      userName: "Sagar Wagh",
      salary: 250000,
    },
    {
      id: 72,
      userName: "Asmita A",
      salary: 150000,
    },
  ];

  const profileCardDivs = userInfo.map((user) => {
    return (
      <div key={user.id} className="user-card">
        <h2>{user.userName}</h2>
        <div className="img">Img</div>
        <p>Salary: {user.salary}</p>
      </div>
    );
  });

  return profileCardDivs;
};

export default function ProfileCards() {
  return (
    <div className="profiles">
      <GetProfileCards />
    </div>
  );
}
