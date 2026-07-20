import Container from "react-bootstrap/Container"
import Nav from "react-bootstrap/Nav"
import Navbar from "react-bootstrap/Navbar"
import BorderColorIcon from "@mui/icons-material/BorderColor"
import EmailRoundedIcon from "@mui/icons-material/EmailRounded"
import LinkedInIcon from "@mui/icons-material/LinkedIn"
import GitHubIcon from "@mui/icons-material/GitHub"

export default function NavBar() {
  return (
    <Navbar fixed="top" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#">Namratha</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#intro">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#experience">Experience</Nav.Link>
            <Nav.Link href="#projects">Projects</Nav.Link>
          </Nav>
          <Nav className="ml-auto">
            <Nav.Link href="mailto:namratha.reddy02@gmail.com">
              <EmailRoundedIcon style={{ fontSize: 20 }} />
            </Nav.Link>
            <Nav.Link href="https://github.com/Nams-04" target="_blank">
              <GitHubIcon style={{ fontSize: 19 }} />
            </Nav.Link>
            <Nav.Link href="https://www.linkedin.com/in/namrathamukthapuram/" target="_blank">
              <LinkedInIcon style={{ fontSize: 21 }} />
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}




// // import { Mail } from 'lucide-react'
// import { Mail } from 'lucide-react'
// import { SiGithub } from '@icons-pack/react-simple-icons'

// //Navbar
// function LinkedInIcon({ size = 18 }) {
//     return (
//       <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
//         <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.446-2.136 2.94v5.666H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452z"/>
//       </svg>
//     )
//   }
// export default function Nav(){
//     return(
//         <nav>
//             <span>Namratha Reddy Mukthapuram</span>
//             <div className="nav__links">

//                      <a href="#work">Home</a>
//                      <a href="about">About</a>
//                      <a href="experience">Experience</a>
//                      <a href="projects">Projects</a>
//             </div>
//             <div className="nav__icons">
//                 <a href="mailto:namratha.reddy02@gmail.com" aria-label="Email">
//                     <Mail size={18} />
//                 </a>
//                 <a href="https://github.com/Nams-04" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
//                     <SiGithub size={18} />
//                 </a>
//                 <a href="https://www.linkedin.com/in/namrathamukthapuram/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
//                 <LinkedInIcon size={18} />
//                 </a>
//             </div>
//         </nav>
//     )
// }