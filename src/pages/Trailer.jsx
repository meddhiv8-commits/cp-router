import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { moviesData } from '../Data'
import { Button } from 'react-bootstrap'
import { IoReturnUpBackSharp } from 'react-icons/io5'

const Trailer = () => {
    const navigate = useNavigate()
    const {id} = useParams()
    const [movie, setMovie] = useState({})

    useEffect(() => {
      const foundMovie = moviesData.find(movie => movie.id === Number(id))
      setMovie(foundMovie)
    }, [id])
    
  return (
    <div className="container">
      <h5>Movie Trailer:</h5>
      <iframe
        className="mx-auto d-block"
        width="921"
        height="518"
        src={movie.trailer}
        title={movie.title}
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
      <Button variant="dark" className='my-2' onClick={()=> navigate(-1)}>
        <IoReturnUpBackSharp />
      </Button>
    </div>
  );
}

export default Trailer