import React, { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap';

const AddMovie = ({add}) => {
    // Modal state
      const [show, setShow] = useState(false);

      const [title, setTitle] = useState("")
      const [description, setDescription] = useState("")
      const [rate, setRate] = useState(0)
      const [posterUrl, setPosterUrl] = useState("")

      const handleTitle = e => setTitle(e.target.value)

      const handleDescription = e => setDescription(e.target.value)

      const handleRate = e => setRate(e.target.value)

      const handlePosterUrl = e => setPosterUrl(e.target.value)
  
      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);

      const handleAdd = () => {
        const newMovie = {id:Math.random(), title, description, rate, posterUrl}
        add(newMovie)
        handleClose()
      }
  return (
    <div className="container d-flex justify-content-center my-3">
      <Button variant="dark" onClick={handleShow}>
        Add new Movie
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Adding new Movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
                onChange={handleTitle}
                type="text"
                placeholder="The joker"
                autoFocus
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Movie description</Form.Label>
              <Form.Control
                onChange={handleDescription}
                as="textarea"
                rows={3}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Rate</Form.Label>
              <Form.Control
                onChange={handleRate}
                type="number"
                placeholder="5"
                min={0}
                max={5}
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Poster URL</Form.Label>
              <Form.Control
                type="text"
                placeholder="https://google.com/image.jpg"
                autoFocus
                onChange={handlePosterUrl}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAdd}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default AddMovie