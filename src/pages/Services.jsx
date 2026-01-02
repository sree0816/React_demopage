import React from 'react'
import bg from '../assets/images/academics.jpg'
import Col from 'react-bootstrap/Col';
import ListGroup from 'react-bootstrap/ListGroup';
import Row from 'react-bootstrap/Row';
import Tab from 'react-bootstrap/Tab';


function Services() {
  return (
    <div id="services" style={{backgroundColor:"rgba(245, 190, 96, 1)", height:'500px',backgroundSize:"cover",
                backgroundPosition:"center",paddingTop:"40px",
            }}>
      <h1 style={styles.h1}>services</h1>
      <div style={{padding:'100px'}}>
        <Tab.Container id="list-group-tabs-example" defaultActiveKey="#link1">
      <Row>
        <Col sm={4}>
          <ListGroup>
            <ListGroup.Item action href="#link1">
             Consulting and Guidance
            </ListGroup.Item>
            <ListGroup.Item action href="#link2">
              Training and Development
            </ListGroup.Item>
             <ListGroup.Item action href="#link3">
              Innovative solutions
            </ListGroup.Item>
             <ListGroup.Item action href="#link4">
              Support and success
            </ListGroup.Item>
          </ListGroup>
        </Col>
        <Col sm={8}>
          <Tab.Content>
            <Tab.Pane eventKey="#link1">We offer personalized consulting and strategic guidance designed to help individuals and organizations navigate challenges with clarity and confidence. By understanding your unique goals, we provide practical insights, expert advice, and actionable plans that support informed decision-making and long-term success.We provide expert guidance tailored to your needs, helping you make informed decisions and achieve your goals with confidence.</Tab.Pane>
            <Tab.Pane eventKey="#link2">Our training and development programs focus on building essential skills, fostering creativity, and encouraging continuous growth. Through hands-on learning, structured workshops, and real-world applications, we help participants enhance their capabilities and stay prepared for future opportunities.Our programs are designed to build skills, inspire growth, and support continuous learning through practical and engaging experiences.</Tab.Pane>
            <Tab.Pane eventKey="#link3">We specialize in delivering innovative solutions that blend creativity, technology, and strategic thinking. By identifying real-world problems and crafting tailored approaches, we help transform ideas into effective, sustainable solutions that drive progress and measurable results.We create smart, effective solutions that combine creativity and strategy to solve real-world challenges.</Tab.Pane>
            <Tab.Pane eventKey="#link4">We provide ongoing support throughout every stage of your journey, from planning to execution and beyond. Our commitment extends beyond delivery—we ensure continuous assistance, reliable resources, and dedicated support to help you achieve lasting success and growth.From planning to execution, we offer reliable support and resources to ensure long-term success and sustainability.</Tab.Pane>

          </Tab.Content>
        </Col>
      </Row>
    </Tab.Container>
      </div>

    </div>
  )
}

export default Services

const styles={
    h1:{
        fontSize:'70px',
        color:"black",
        // textShadow:"5px 2px black",,
        textAlign:"center"
        
    }
}
