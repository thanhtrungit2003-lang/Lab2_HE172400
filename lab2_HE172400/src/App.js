import React, { useState } from "react";
import initialMovies from "./data/movies";
import Header from "./components/Header";
import Banner from "./components/Banner";
import MovieList from "./components/MovieList";
import MyTickets from "./components/MyTickets";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [tickets, setTickets] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleBookTicket = (movie) => {
    if (movie.availableTickets <= 0) return;

    setMovies((prev) =>
      prev.map((m) =>
        m.id === movie.id
          ? {
              ...m,
              soldTickets: m.soldTickets + 1,
              availableTickets: m.availableTickets - 1
            }
          : m
      )
    );

    setTickets((prev) => {
      const existing = prev.find((t) => t.id === movie.id);
      if (existing) {
        return prev.map((t) =>
          t.id === movie.id ? { ...t, quantity: t.quantity + 1 } : t
        );
      }
      return [
        ...prev,
        {
          id: movie.id,
          name: movie.name,
          price: movie.price,
          quantity: 1
        }
      ];
    });
  };

  const handleCancelTicket = (movieId) => {
    const ticket = tickets.find((t) => t.id === movieId);
    if (!ticket) return;

    setMovies((prev) =>
      prev.map((m) =>
        m.id === movieId
          ? {
              ...m,
              soldTickets: m.soldTickets - ticket.quantity,
              availableTickets: m.availableTickets + ticket.quantity
            }
          : m
      )
    );

    setTickets((prev) => prev.filter((t) => t.id !== movieId));
  };

  const totalTickets = tickets.reduce((sum, t) => sum + t.quantity, 0);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        totalTickets={totalTickets}
      />
      <Banner />
      <MovieList
        movies={movies}
        searchTerm={searchTerm}
        onBookTicket={handleBookTicket}
      />
      <MyTickets tickets={tickets} onCancelTicket={handleCancelTicket} />
      <Footer />
    </div>
  );
}

export default App;
