import { Card } from "react-bootstrap";

export default function MovieCard({ movie }) {
  return (
    <Card className="mb-4 shadow-sm h-100">
      <Card.Img
        variant="top"
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x445?text=No+Image"}
        alt={movie.Title}
      />
      <Card.Body>
        <Card.Title className="fs-6">{movie.Title}</Card.Title>
        <Card.Text>
          {movie.Year}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
