import React from 'react';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './components/Home';
import Homepage from './components/Homepage';
import '@fontsource/roboto';
import Education from './components/Education';
import Contactus from './components/Contactus';
import Technology from './components/Technology';
import Project from './components/Project';
import Aboutus from './components/Aboutus';
import { Routes } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
import { Route } from 'react-router-dom';

function App() {
  return (
    <>
    
      <BrowserRouter>
        <Home />
        <Routes>
          <Route path={'./Home'}  element={Home}>
          </Route>
        </Routes>
      </BrowserRouter>
      <Homepage />
      <Aboutus/>

      <Education />
      <Technology/>
      <Project />
   
      <Contactus />
      
    
    </>
  );
}

export default App;
