import React from 'react'

const navMenus = [
  {
    name: "Home",
    link: "/#home",
  },
  {
    name: "About",
    link: "/#about",
  },
  {
    name: "Services",
    link: "/#services",
  },
  {
    name: "Contact",
    link: "#",
  },
]

const NavBar = () => {
  return (
    <>
      <nav className='bg-secondary'>
        <div className='container flex just'>
          <h1 className='text-3xl text-orange-300'>Porfolio</h1>
          {/* {Desktop Menu} */}
          <div>
            <ul className='flex items-center gap-4'>
              {navMenus.map((menu) => (
                <li>
                  <a href="{menu.link}">{menu.name}</a>
                </li>
              ))}
            </ul>
          </div>
          {/* {Mobile Menu} */}
          <div></div>
        </div>
      </nav>
    </>
  );
};

export default NavBar