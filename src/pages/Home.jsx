import React from 'react'
import bg from '../assets/images/academics.jpg'

function Home() {
  return (
   <div style={{display:'flex',backgroundColor:"rgba(245, 190, 96, 1)"}}>
     <div  id="home" style={{backgroundImage:`url(${bg})`,height:'600px',backgroundSize:"cover",
        backgroundPosition:"center",paddingTop:"200px",textAlign:"center",width:"50%"
    }}>
      
    </div>
    <div id="home" style={{height:'500px',backgroundSize:"cover",
        backgroundPosition:"center",paddingTop:"200px",textAlign:"center",width:"50%"
    }}>
      <h1 style={styles.h1}>Home</h1>
      <div style={styles.homecontent}>
        <p>Welcome to a place where ideas take shape and goals become reality. We work closely with you to understand your needs and create solutions that are simple, effective, and built to last.</p>

      </div>
    </div>
   </div>
  )
}

export default Home

const styles={
    h1:{
        fontSize:'50px',
        color:"black",
        // textShadow:"5px 2px black",
    },

    homecontent:{backgroundColor:'white',height:"250px",width:"60%",margin:'40px 20%',color:"black",padding:'50px 30px',
      fontSize:'20px',borderRadius:'10px',opacity:"6"

    }
}
