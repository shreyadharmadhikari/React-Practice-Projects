import React from "react";

function GetListItems() {
  const thingsToCarry = [
    "Water Bottle",
    "Swimming Costume",
    "Goggles",
    "Scarf / Cap",
    "Energy Bar",
    "Snacks",
    "Maggie",
    "Happy Heart",
  ];

  const listItems = thingsToCarry.map((item) => <li key={item}>{item}</li>);
  return listItems;
}

export default function PackingList() {
  return (
    <ul>
      <GetListItems />
    </ul>
  );
}
