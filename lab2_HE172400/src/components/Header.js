import React from "react";

function Header({ searchTerm, onSearchChange, totalTickets }) {
  return (
    <nav className="navbar navbar-expand-lg ">
      <div className="container">

        <a className="navbar-brand" href="#home">
          Home
        </a>
        <div className="navbar-nav me-auto">
          <a className="nav-link" href="#movies">
            Movies
          </a>
          <a className="nav-link" href="#my-tickets">
            My Tickets ({totalTickets})
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Header;
