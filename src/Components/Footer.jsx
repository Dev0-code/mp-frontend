import React from 'react'
import { Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
      <div className='container-fluid px-5' style={{backgroundColor:"#a303ffff"}}>
        <Row className=' p-3 pt-5'>
          <Col lg={4} md={6} sm={12}>
            <h4><b>Media Player</b></h4><hr />
            <p style={{ textAlign: "justify" }}>A media player is a software application or web component designed to play audio, video, or both. It allows users to control playback, manage playlists, adjust volume, and customize the viewing or listening experience. Common features include play, pause, stop, forward, rewind, and full-screen modes.</p>
          </Col>

          <Col lg={4} md={6} sm={12}>
            <h4><b>Links</b></h4><hr />
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              <li style={{ padding: "4px 0" }}>
                <Link to="/" className="text-dark text-decoration-none d-block">Landing</Link>
              </li>
              <li style={{ padding: "4px 0" }}>
                <Link to="/home" className="text-dark text-decoration-none d-block">Home</Link>
              </li>
              <li style={{ padding: "4px 0" }}>
                <Link to="/his" className="text-dark text-decoration-none d-block">Watch History</Link>
              </li>
            </ul>
          </Col>

          <Col lg={4} md={6} sm={12}>
          <h4><b>Contact Us</b></h4><hr />
          <p>Email : mediaplayer07@gmail.com</p>
          <p>Ph no : +91 9876543210</p>
          <div>
            <textarea name="" className='form-control mb-2 rounded' placeholder='Feedbacks' id=""></textarea>
            <button className='btn btn-dark'>Submit</button>
          </div>
          </Col>
        <p className='text-center mt-4'>Mediaplayer 2025 &#169; All Rights Resevered </p>
        </Row>
      </div>
    </>
  )
}

export default Footer
