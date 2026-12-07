import React from "react";

function MovieCard({ movie, onBookTicket }) {
  const isSoldOut = movie.availableTickets <= 0;

  return (
    <div className="card h-100">
      <img
        src={movie.image}
        alt={movie.name}
        className="card-img-top"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column">

        <p className="card-text small text-muted mb-2">
          Genre: {movie.genre} <br />
          Duration: {movie.duration} mins <br />
          Release: {movie.releaseDate} <br />
          Price: {movie.price.toLocaleString("vi-VN")} đ <br />
          Available: {movie.availableTickets} / {movie.totalTickets}
        </p>

        <button
          type="button"
          className={`btn mt-auto ${isSoldOut ? "btn-secondary" : "btn-primary"}`}
          disabled={isSoldOut}
          onClick={() => onBookTicket(movie)}
        >
          {isSoldOut ? "Buy Ticket" : "Buy Ticket"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
