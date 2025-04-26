import React, { useEffect, useState } from "react";
import BookingCard from "../../Components/BookingCard/BookingCard";
import { Link } from "react-router";
import ConsultationFeeChart from "../../Components/BarChart/BarChart";

const BookDetails = () => {
  const [allBooking, setAllBooking] = useState([]);

  
  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("doctorInfo")) || [];
    setAllBooking(storedBookings);
  }, []);

  return (
    <div>
      {allBooking.length > 0 && <ConsultationFeeChart bookingData={allBooking} />}
      
      <div className="mt-[100px]">
        <div>
          {allBooking.length > 0 ? (
            <>
              <div className="text-center">
                <h2 className="font-bold text-3xl">My Today Appointments</h2>
                <p className="text-base mt-4">
                  Our platform connects you with verified, experienced doctors
                  across various specialties — all at your convenience.
                </p>
              </div>

              {allBooking.map((booking) => (
                <BookingCard
                  key={booking.registrationNumber}
                  booking={booking}
                />
              ))}
            </>
          ) : (
            <div className="h-[45vh] flex flex-col justify-center items-center gap-5">
              <p className="flex items-center justify-center text-center font-semibold text-3xl">
                No appointments booked.
              </p>
              <Link
                to="/"
                className="bg-blue-500 text-center text-white px-4 py-2 w-54 rounded-2xl hover:bg-blue-800 ease-in duration-300 cursor-pointer"
              >
                Back To Home
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;