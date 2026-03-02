import { useParams } from "react-router-dom";

function BookingDetails() {

  const { id } = useParams();

  return (
    <div style={{ padding: "40px" }}>
      <h2>Admin Booking Approval Page</h2>
      <p>Booking ID: {id}</p>

      <button>Approve</button>
      <button>Reject</button>
    </div>
  );
}

export default BookingDetails;