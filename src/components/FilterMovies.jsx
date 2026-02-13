import React from "react";
import { Button, Form } from "react-bootstrap";
import ReactStars from "react-stars";

const FilterMovies = ({
  filterTitle,
  setFilterTitle,
  filterRate,
  setFilterRate,
  resetFilter,
}) => {
  console.log(filterRate);
  return (
    <div className="container py-2">
      <Form>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>Filter</Form.Label>
          <Form.Control
            value={filterTitle}
            onChange={(e) => setFilterTitle(e.target.value)}
            className="w-50"
            type="email"
            placeholder="Search by movie's title..."
          />
        </Form.Group>
        <ReactStars
          onChange={(rate) => setFilterRate(rate)}
          value={filterRate}
          count={5}
          size={32}
          color2={"#ffd700"}
          half={false}
        />
        <Button variant="outline-dark" onClick={resetFilter}>Reset</Button>
      </Form>
    </div>
  );
};

export default FilterMovies;
