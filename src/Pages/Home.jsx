import React, { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import AddVideo from '../Components/AddVideo'
import VideoList from '../Components/VideoList'
import Category from '../Components/Category'
import { Link } from 'react-router-dom'

function Home() {
  const [addResponse, setAddResponse] = useState("");

  return (
    <>
      <div className='container-fluid bg-light  p-5'>
        <div className='d-flex justify-content-between'>
          <h2 className='mt-3'>All Videos</h2>
          <Link to={'/his'} className='btn' style={{ textDecoration: "none" }}>Watch History <i className="fa-solid fa-angles-right"></i></Link>
        </div>
        <hr />
        <Row className='mt-4'>
          <Col sm={12} md={2}>
            <h5>Add Video</h5>
            <AddVideo setadd={setAddResponse} />
          </Col>
          <Col sm={12} md={7}>
            <h5>Videos</h5>
            <VideoList addres={addResponse} />
          </Col>
          <Col sm={12} md={3}>
            <h5>Category</h5>
            <Category />
          </Col>
        </Row>
      </div>
    </>
  )
}

export default Home
