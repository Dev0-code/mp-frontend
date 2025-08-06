// import Container from 'react-bootstrap/Container';
// import Navbar from 'react-bootstrap/Navbar';
// import { Link } from 'react-router-dom'
// function Header() {
//   return (
//     <>
//       <Navbar className="bg-primary shadow" style={{height:"70px"}}>
//         <Container>
//           <Navbar.Brand href="#home">
//             <i className="fa-solid fa-cloud-arrow-up fa-bounce fa-lg" style={{color: "#000000"}}></i>
//             {' '}
//             <Link to={'/'}  style={{fontWeight:"bold", textDecoration:"none", color:"black"}}>Media Player</Link>
//           </Navbar.Brand>
//         </Container>
//       </Navbar>
//     </>
//   )
// }

// export default Header


import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <Navbar className="shadow" style={{ height: "70px", backgroundColor:"#a303ffff" }}>
      <Container>
        <Navbar.Brand as={Link} to="/" style={{ fontWeight: "bold", textDecoration: "none", color: "black" }}>
          <i className="fa-solid fa-cloud-arrow-up fa-bounce fa-lg" style={{ color: "#000000" }}></i>
          {' '}
          Media Player
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
}

export default Header;
