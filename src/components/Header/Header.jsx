import React from 'react'
import logo from "../../assets/taskenginelogo.png"
import "./Header.css"

const Header = ({theme, setTheme}) => {
  return (
    <header className='nav'>
        <nav className='navbar'>
            <div className='leftNav'>
                <img className='logoImg' src={logo} alt="task engine logo" />
            </div>

            <div className='themeBox'>
              <span onClick = {() => setTheme("light")} className={`${theme === 'light' ? 'selected' : ''} themeSelector light`}></span>
              <span onClick = {() => setTheme("dark")} className={`${theme === 'dark' ? 'selected' : ''} themeSelector dark`}></span>
              <span onClick = {() => setTheme("gOne")} className={`${theme === 'gOne' ? 'selected' : ''} themeSelector gOne`}></span>
              <span onClick = {() => setTheme("gTwo")} className={`${theme === 'gTwo' ? 'selected' : ''} themeSelector gTwo`}></span>
              <span onClick = {() => setTheme("gThree")} className={`${theme === 'gThree' ? 'selected' : ''} themeSelector gThree`}></span>
            </div>
        </nav>
    </header>
  )
}

export default Header
