import React from "react";

function MyTickets({ tickets, onCancelTicket }) {
  const totalAmount = tickets.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div id="my-tickets" className="container my-4">
      <h4 className="mb-3">My Tickets</h4>

      {tickets.length === 0 ? (
        <p className="text-muted">No tickets booked yet.</p>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-striped table-bordered table-hover">
              <thead>
                <tr>
                  <th>Movie</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket.id}>
                    <td>{ticket.name}</td>
                    <td>{ticket.price.toLocaleString("vi-VN")} đ</td>
                    <td>{ticket.quantity}</td>
                    <td>{(ticket.price * ticket.quantity).toLocaleString("vi-VN")} đ</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => onCancelTicket(ticket.id)}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h5>Total: {totalAmount.toLocaleString("vi-VN")} đ</h5>
        </>
      )}
    </div>
  );
}

export default MyTickets;
