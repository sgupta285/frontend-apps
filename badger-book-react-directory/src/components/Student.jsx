import React from "react";

const Student = (props) => {
  // Grab props
  const { name, major, credits, fromWisconsin, interests } = props;

  // Short display
  return (
    <div>
      <h2>
        {name.first} {name.last}
      </h2>
      <p>
        {name.first}'s major: <strong>{major}</strong>
      </p>
      <p>
        {name.first} takes <strong>{credits}</strong> credits.
      </p>
      {fromWisconsin ? (
        <p>{name.first} is from WI.</p>
      ) : (
        <p>{name.first} is not from WI.</p>
      )}
      <p>Interests:</p>
      <ul>
        {interests.map((interest) => (
          <li key={interest}>{interest}</li>
        ))}
      </ul>
    </div>
  );
};

export default Student;
