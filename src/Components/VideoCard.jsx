import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { addHistory, deleteVideos } from '../Services/allApi';
import { toast } from 'react-toastify';

function VideoCard({ video, setdel, cat }) {
  const [show, setShow] = useState(false);

  const removeVideo = async (id) => {
    const result = await deleteVideos(id);
    console.log(result);
    if (result.status === 200) {
      toast.success("Video Deleted!!");
      setdel(result);
    }
    else {
      toast.error("Something went wrong!!");
    }
  }

  const handleClose = () => setShow(false);

  const handleShow = async () => {
    const dt = new Date()
    const data = { videoId: video.id, videoUrl: video.videoUrl, datetime: dt, caption: video.caption }
    const res = await addHistory(data);
    console.log(res.data)
    setShow(true);
  };

  const handleDrag = (ev, val) => {
    console.log("Draging...");
    console.log(val);
    ev.dataTransfer.setData('video', JSON.stringify(val))
  }

  return (
    <>
      <Card style={cat ? { width: '20rem' } : { width: "17em" }} className='rounded' draggable="true" onDragStart={(e) => { handleDrag(e, video) }}>
        <Card.Img className='mt-3 rounded-3' onClick={handleShow} style={{ cursor: 'pointer' }} variant="top" src={video.image} height={190} width={185} />
        <Card.Body className='d-flex justify-content-between'>
          <Card.Title>{video.caption}</Card.Title>
          <Button onClick={() => { removeVideo(video.id) }} className='btn' style={{ backgroundColor: '#ffffff', border: 0 }}><i className="fa-solid fa-trash" style={{ color: "#ff0000", }} /></Button>
        </Card.Body>
      </Card>

      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
        <Modal.Header closeButton>
          <Modal.Title>{video.caption}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <iframe width="100%" height="315" src={video.videoUrl} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary">Understood</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default VideoCard
