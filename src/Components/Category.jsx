import { useState } from 'react'
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form'
import { toast } from 'react-toastify';
import { addCategory } from '../Services/allApi';
import CategoryList from './CategoryList';

function Category() {
  const [show, setShow] = useState(false);
  const [addRes, setAddRes] = useState("")
  const [category, setCategory] = useState({
    catId: "", CatName: "", CatVideo: []
  })

  const submitForm = async() => {
    const {catId,CatName} = category;
    if(!catId || !CatName){
      toast.info("Invalid Input")
    }
    else{
      const res = await addCategory(category);
      if(res.status == 201){
        toast.success("Category Added!!")
        handleClose()
        setCategory({
          catId:"",CatName:"",CatVideo:[]
        })
        setAddRes(res)
      }
      else{
        toast.error("Category Addition Failed!!")
        console.log(res)
      }
    }
  }

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <div className='d-grid'>
        <button onClick={handleShow} className='btn btn-secondary'>Add Category</button>
      </div>

      <Modal show={show} onHide={handleClose} backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title>Add Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <FloatingLabel controlId="floatingId" label="Category ID" className="mb-3">
              <Form.Control type="text" onChange={(e) => { setCategory({ ...category, catId: e.target.value }) }} placeholder="1" className='rounded' />
            </FloatingLabel>
            <FloatingLabel controlId="floatingCat" label="Category Name" className="mb-3">
              <Form.Control type="text" onChange={(e) => { setCategory({ ...category, CatName: e.target.value }) }} placeholder="2" className='rounded' />
            </FloatingLabel>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="success" onClick={submitForm}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>

      <CategoryList addres = {addRes}/>

    </>
  )
}

export default Category
