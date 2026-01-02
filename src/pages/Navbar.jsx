import React from 'react'

function Navbar() {
  return (
    <div style={styles.navbar}>
      <ul style={styles.ul}>
        <li ><a style={styles.li} href="#home">Home</a></li>
        <li><a style={styles.li} href="#about">About</a></li>
        <li><a style={styles.li} href="#services">Services</a></li>
        <li><a style={styles.li} href="#contact">Contact</a></li>

      </ul>
    </div>
  )
}

export default Navbar

const styles={
    navbar:{
        backgroundColor:"rgba(245, 190, 96, 1)",
        padding:"12px 25px"
    },
    ul:{
        listStyle:'none',
        display:"flex",
        gap:"20px",

    },

    li:{textDecoration:"none",
        color:'black',
        fontSize:"20px",
        fontWeight:"500"
    }


}
