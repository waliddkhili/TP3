import React, { useState } from "react";

function ListeCourses() {
  const [articles, setArticles] = useState([]);
  const [newArtical, setNewArtical] = useState("");
  const addArticles = () => {
    const newList = [...articles];
    newList.push(newArtical);
    setArticles(newList);
    setNewArtical("");
  };
  return (
    <div>
      <h1>Ajouter un article</h1>
      <input
        type="text"
        onChange={(e) => setNewArtical(e.target.value)}
        value={newArtical}
      />
      <button onClick={addArticles}>Ajouter un article</button>
      <h1>liste des articles:</h1>
      {articles.map((article) => (
        <p>{article}</p>
      ))}
    </div>
  );
}

export default ListeCourses;
