import React from "react";
import { Navbar, Hero, About, Tech, Experience, Works, Contact } from "./components";

const App = () => {
  return (
    <div className="bg-primary min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <About />
 <Experience />
       <Tech />
      <Works />
      <Contact />
    </div>
  );
};

export default App;
