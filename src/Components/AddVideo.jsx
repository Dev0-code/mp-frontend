import React, { useState } from 'react'
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form'
import { toast } from 'react-toastify'
import { addVideo } from '../Services/allApi';


function AddVideo({setadd}) {
  const [show, setShow] = useState(false);

  const [video, setVideo] = useState({
    videoId: '',
    caption: '',
    image: '',
    videoUrl: ''
  })

  const submitForm = async () => {
    const { videoId, caption, image, videoUrl } = video;
    if (!videoId || !caption || !image || !videoUrl) {
      toast.info("Enter Full details");
    }
    else {

      // Changing watch url to embed url
      const code = videoUrl.split("v=")[1];
      const embedUrl = `https://www.youtube.com/embed/${code}?si=9vhFsd9TFqEFHwXM&autoplay=1`;
      video.videoUrl=embedUrl;

      const result = await addVideo(video);
      // console.log(result);
      if (result.status === 201) {
        setadd(result);
        toast.success("Upload Successfull")
        handleClose();
        setVideo({
          videoId: '',
          caption: '',
          image: '',
          videoUrl: ''
        })
      }
      else {
        toast.error("Upload Failed!!!")
      }
    }
  }

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // console.log(video)

  return (
    <>
      <div className=' d-flex justify-content-center align-items-center' style={{ height: '100%' }}>
        <button className='btn' onClick={handleShow}>
          <i className="fa-solid fa-folder-plus fa-2xl"></i>
        </button>
      </div>

      <Modal show={show} onHide={handleClose} backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title>Upload Video Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <FloatingLabel controlId="floatingId" label="Video ID" className="mb-3">
              <Form.Control type="text" onChange={(e) => { setVideo({ ...video, videoId: e.target.value }) }} placeholder="1" className='rounded' />
            </FloatingLabel>
            <FloatingLabel controlId="floatingCaption" label="Caption" className="mb-3">
              <Form.Control type="text" onChange={(e) => { setVideo({ ...video, caption: e.target.value }) }}
                placeholder="2" className='rounded' />
            </FloatingLabel>
            <FloatingLabel controlId="floatingImage" label="Video Image URL" className="mb-3">
              <Form.Control type="text" onChange={(e) => { setVideo({ ...video, image: e.target.value }) }} placeholder="3" className='rounded' />
            </FloatingLabel>
            <FloatingLabel controlId="floatingVideo" label="Youtube Video URL" className="mb-3">
              <Form.Control type="text" onChange={(e) => { setVideo({ ...video, videoUrl: e.target.value }) }} placeholder="4" className='rounded' />
            </FloatingLabel>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="success" type='button' onClick={submitForm}>
            Upload
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default AddVideo
