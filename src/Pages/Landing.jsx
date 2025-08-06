import React from 'react'
import { Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Card from 'react-bootstrap/Card';
import landing from '../assets/landing.avif'

function Landing() {
  return (
    <>
      <div className="container w-75">
        <div className='py-5 my-5'>
          <Row>
            <Col lg={6} md={6} sm={12} className='d-flex flex-column justify-content-center'>
              <h2>Media Player</h2>
              <p>A sleek and responsive media player that lets you stream audio and video with ease. Includes support for all major file formats, playlists, and intuitive controls.</p>
              <Link to={'/home'} className='btn btn-success'>Let's Go</Link>
            </Col>
            <Col lg={6} md={6} sm={12}>
              {/* <img src="https://img.freepik.com/premium-vector/listening-music-with-music-player-application_7087-1067.jpg" className='img-fluid' alt="" /> */}
              <img src={landing} alt="No image" />
            </Col>
          </Row>
        </div>
        <div className='py-5 d-flex flex-column justify-content-center align-items-center'>
          <h2 className='text-center pb-1'>Features</h2>
          <Row>
            <Col lg={4} md={6} sm={12}>
              <Card className='shadow mt-4' style={{ width: '18rem' }}>
                <Card.Img variant="top" src="https://i.pinimg.com/originals/e6/d2/27/e6d22708bcabc0b47b837a5da9794df0.gif" />
                <Card.Body>
                  <Card.Title>Manage Videos</Card.Title>
                  <hr />
                  <Card.Text>
                    Easily upload, organize, and play your favorite videos in one place.
                    Add, delete, and categorize videos effortlessly for a seamless viewing experience.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4} md={6} sm={12}>
              <Card className='shadow mt-4' style={{ width: '18rem' }}>
                <Card.Img variant="top" src="https://cdn.dribbble.com/userupload/21869838/file/original-f703244db983a8e183191568045eb3eb.gif" />
                <Card.Body>
                  <Card.Title>Upload Videos</Card.Title>
                  <hr />
                  <Card.Text>
                    Upload your favorite videos to watch anytime, anywhere.Your videos, your playlist — upload now and enjoy.Click below to upload a video and start watching.
                  </Card.Text>

                </Card.Body>
              </Card>
            </Col>
            <Col lg={4} md={6} sm={12}>
              <Card className='shadow mt-4' style={{ width: '18rem' }}>
                <Card.Img variant="top" src="https://cdn.dribbble.com/userupload/42345845/file/original-36318a777814b2d02421f3f3f283b610.gif" />
                <Card.Body>
                  <Card.Title>Watch History</Card.Title>
                  <hr />
                  <Card.Text>
                    Watch History helps you easily track all the videos you've recently viewed. Revisit favorites or continue watching from where you left off.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>
        <div className='py-5 my-5'>
          <Row>
            <Col lg={6} md={6} sm={12} className='d-flex flex-column justify-content-center'>
              <h2>Simple and Fast</h2>
              <p style={{textAlign:"justify"}}>This media player is designed for speed and simplicity. No clutter, just smooth audio and video playback.Enjoy a fast and responsive media experience with an easy-to-use interface.Lightweight and efficient, this media player handles your media files without slowing you down.</p>
            </Col>
            <Col lg={6} md={6} sm={12} className='ps-2'>
              <iframe width="100%" height={315} src="https://www.youtube.com/embed/YAOIbHBEvi0?si=3Pe0a89T6tznw-RC" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            </Col>
          </Row>
        </div>
      </div>
    </>
  )
}

export default Landing
