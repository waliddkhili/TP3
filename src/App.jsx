import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import Bienvenu from "./Components/Bienvenu";
import Compteur from "./Components/Compteur";
import Formulaire from "./Components/Formulaire";
import ListeCourses from "./Components/ListeCourses";
import TodoApp from "./Components/TodoApp";

function App() {
  return (
    <>
      {/* <h3>Composant Bienvenu</h3>
      <Bienvenu nom="walid" />
      <hr />
      <h3>Composant Compteur</h3>
      <Compteur />
      <hr />
      <h3>Composant Formulaire</h3>
      <Formulaire /> */}
      {/* <ListeCourses /> */}
      <TodoApp />
    </>
  );
}

export default App;
