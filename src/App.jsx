import {useState} from 'react';
import {Container, Row, Col} from 'react-bootstrap';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import MovieModal from './components/MovieModal';

function App(){
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const searchMovies = async (query) => {
    // ganti api key
    const res = await fetch(`https://www.omdbapi.com/?apikey=50255e15&s=${query}`);
    const data = await res.json();
    console.log(data); // <--- cek hasil di console
    setMovies(data.Search || []);
  }

  const fetchMovieDetail = async (imdbID) => {
  const res = await fetch(`https://www.omdbapi.com/?apikey=50255e15&i=${imdbID}`);
  const data = await res.json();
  setSelectedMovie(data);
  setShowModal(true);
};


  return (
  <Container className="py-4">
    <h1 className="mb-4 text-center text-primary fw-bold">
      Mini Dashboard Film
    </h1>

    <SearchBar onSearch={searchMovies} />

    {/* Jika belum ada pencarian */}
    {movies.length === 0 ? (
      <div className="text-center mt-5">
        <p className="text-muted fs-5">
          Tidak ada data. Coba cari judul film di atas.
        </p>
      </div>
    ) : (
      <Row className="g-4">
        {movies.map((movie) => (
          <Col key={movie.imdbID} xs={6} md={3}>
            <div
              onClick={() => fetchMovieDetail(movie.imdbID)}
              style={{ cursor: "pointer" }}
              className="h-100"
            >
              <MovieCard movie={movie} />
            </div>
          </Col>
        ))}
      </Row>
    )}

    <MovieModal
      show={showModal}
      onHide={() => setShowModal(false)}
      movie={selectedMovie}
    />
  </Container>
);
}

export default App;