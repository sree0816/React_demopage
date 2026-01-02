import React from 'react'
import bg from '../assets/images/academics.jpg'
import Carousel from 'react-bootstrap/Carousel';


function About() {
  return (
    <div id='about' style={{backgroundImage:`url(https://plus.unsplash.com/premium_photo-1676490356616-187aa70384a3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWltb3NhfGVufDB8fDB8fHww)`,height:'800px',backgroundSize:"cover",
            backgroundPosition:"center",paddingTop:"200px",textAlign:"center"
        }}>
      <div style={styles.aboutcontent}>
        <h1 style={styles.h1}>About</h1>
        <p style={{marginTop:"20px"}}>We are a purpose-driven organization built on the belief that growth begins with opportunity.
           What started as a simple idea—to make learning, innovation, and support more accessible—has
            grown into a space where people are empowered to achieve their full potential.
           Every step we take is guided by a commitment to quality, integrity, and meaningful impact.</p>
        <div style={{display:"flex",gap:"40px"}}>
          <div style={styles.car}>
            <h2>Mission</h2>
            <p>To empower individuals through innovative solutions, meaningful experiences, 
              and a commitment to excellence that creates lasting value for our community.</p>
          </div>
          <div style={styles.car}>
          <h2>Vision</h2>
          <div>To become a trusted and inspiring force that shapes a 
            future where opportunity, knowledge, and growth are accessible to all.</div>
</div>
        </div>
      </div>
    </div>
  )
}

export default About

const styles={
    h1:{
        fontSize:'70px',
        color:"black",
        // textShadow:"5px 2px black",
    }
,
    aboutcontent:{
      backgroundColor:"white",height:"550px",width:"80%",opacity:"0.85",padding:"20px",marginLeft:"150px"

    },
    car:{
      width:"500px",
      backgroundColor:"black",
      color:"white",
      height:'200px',
      borderRadius:"10px",
      marginLeft:'40px',
      marginTop:"30px",padding:'20px',
      opacity:"9"
    }
}
