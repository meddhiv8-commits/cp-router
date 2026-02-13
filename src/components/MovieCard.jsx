import React from "react";
import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import ReactStars from "react-stars";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate()
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        style={{ height: "25rem" }}
        variant="top"
        src={movie.posterUrl}
      />
      <Card.Body>
        <Card.Title>{movie.title}</Card.Title>
        <Card.Text
          className="border p-2 rounded"
          style={{ height: "4rem", overflow: "scroll" }}
        >
          {movie.description}
        </Card.Text>
        <Card.Text className="d-flex align-items-center justify-content-between">
          <span>Rating: {movie.rate} / 5</span>
          <ReactStars
            count={5}
            size={24}
            color2={"#ffd700"}
            value={movie.rate}
            edit={false}
            half={false}
          />
        </Card.Text>
        <div className="d-flex justify-content-between">
          <Button
            onClick={() => navigate(`/trailer/${movie.id}`)}
            variant="outline-dark"
          >
            Watch Trailer
          </Button>
          <Button
            onClick={() => navigate(`/description/${movie.id}`)}
            variant="dark"
          >
            Description
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
