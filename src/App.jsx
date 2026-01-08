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

function App() {
  const [count, setCount] = useState(0)

   return (
    <>
     
      <Routes>
        <Route
          path="/"
          element={
            <>
             <Navbar />
              <Hero />
              <About />
              <Things />
              <Image />
              <Content />
              <Contact />
            </>
          }
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/book" element={<Book/>}/> 
      </Routes>
    </>
  )
}

export default App
