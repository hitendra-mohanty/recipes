import React from 'react'
import {Menu} from "semantic-ui-react"
import recipes from "../../assets/recipes.PNG"
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='style-navbar'>
    <Menu borderless fixed='top' >
        <Menu.Item>
            <img src={recipes} alt='logo'style={{width:100}}/>
        </Menu.Item>
        <Menu.Item name='Home' as={Link} to="/"/>
        <Menu.Item name='Recipes' as={Link} to="/recipes" />
    </Menu>
    </div>
  )
}

export default Navbar
