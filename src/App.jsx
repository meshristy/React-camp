import { useState } from 'react'
//import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import './App.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Herosec/Hero'
import { About } from './components/About/About'
import { Things } from './components/Things/Things'
import { Image } from './components/image-sec/Image'
import { Content } from './components/content/Content'
import { Contact } from './components/Contact/Contact'
import { Signup } from './components/signup/Signup'
import { Book } from './components/Book/Book';

import Home from './Pages/Home';
import AboutPage from './Pages/About';
import ContactPage from './Pages/ContactPage';
import GalleryPage from './Pages/GallaryPage';
import ThingsPage from './Pages/Things';
import { Footer } from './components/Footer/Footer';
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/things" element={<ThingsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/book" element={<Book />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;