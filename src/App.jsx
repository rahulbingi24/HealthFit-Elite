import './App.css'
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';
import Programs from './Components/Programs/Programs';
import Trainers from './Components/Trainers/Trainers';
import Contact from './Components/Contact/Contact';
import { useEffect } from 'react';
import Footer from './Components/Footer/Footer';


export const App = () => {
  useEffect(()=>{
    const revelElement = document.querySelectorAll(".reveal");
    const handleScroll = () => {
      revelElement.forEach((el)=>{
        const top = el.getBoundingClientRect().top
        if(top < window.innerHeight - 100) el.classList.add("active")
      })
    }

    window.addEventListener("scroll", handleScroll)
    return ()=>window.removeEventListener("scroll",handleScroll);
  },)

  return (
    <div>
      <Navbar/>
      <Hero/>
      <Programs/>
      <Trainers/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App;