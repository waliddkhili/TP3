import React, { useState } from "react";

function Formulaire() {
  const [nom, setNom] = useState();
  const handleInputChange = (e) => {
    setNom(e.target.value);
  };
  const handleClick = (e) => {
    alert(`Bonjour, ${nom}`);
  };
  return (
    <div>
      <input type="text" placeholder="Nom" onChange={handleInputChange} />
      <button onClick={handleClick}>Click</button>
    </div>
  );
}

export default Formulaire;
