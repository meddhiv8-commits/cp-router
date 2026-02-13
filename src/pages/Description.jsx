import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { moviesData } from '../Data'
import { Button } from 'react-bootstrap'
import { IoReturnUpBackSharp } from "react-icons/io5";

const Description = () => {
    const navigate = useNavigate()
    const {id} = useParams()
    const [movie, setMovie] = useState({})

    useEffect(() => {
      const foundMovie = moviesData.find(movie => movie.id === Number(id))
      setMovie(foundMovie)
    }, [id])
    
  return (
    <div className="container py-5">
      <h5>Movie Description: </h5>
      <h2>{movie.description}</h2>
      <Button variant='dark' className='my-5' onClick={()=> navigate(-1)}>
        <IoReturnUpBackSharp />
      </Button>
    </div>
  );
}

export default Description