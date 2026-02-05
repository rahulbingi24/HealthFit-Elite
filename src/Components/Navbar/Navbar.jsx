import './Navbar.css'

const Navbar = () => {
  return (
    <nav className='navbar'>
        <div className='nav-logo'>
            Health<span className='nav-fit'><sup>Fit</sup></span> <span className='nav-elite'>Elite</span>
        </div>
        <ul className='nav-links'>
            <a href="#hero">
              <li>Home</li>
            </a>
            <a href="#programs">
              <li>Programs</li>
            </a>
            <a href="#trainers">
              <li>Trainer</li>
            </a>
            <a href="#contact">
              <li>Contact</li>
            </a>
        </ul>
        <button className='join-now-btn'>Join Now</button>
    </nav>
  )
}

export default Navbar