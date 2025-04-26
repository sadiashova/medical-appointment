import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const BookingCard = ({ booking }) => {
  const { name, education, consultationFee, registrationNumber } = booking;
  const [allBooking, setAllBooking] = useState([]);

 
  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("doctorInfo")) || [];
    setAllBooking(storedBookings);
    console.log("Stored bookings:", storedBookings);
  }, []);

 
  const handleCancel = (registrationNumber) => {
    // Filter out the canceled booking
    const updatedBookings = allBooking.filter(
      (booking) => booking.registrationNumber !== registrationNumber
    );

    // Show a toast notification for cancellation
    toast("This Appointment is canceled!");

    // Update the localStorage with the updated list
    localStorage.setItem("doctorInfo", JSON.stringify(updatedBookings));

    // Update the component state to reflect the changes
    setAllBooking(updatedBookings);
  };

  return (
    <div className="bg-[#F8F8F8] rounded-xl p-5 my-4 mx-20 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="font-semibold text-[16px] text-[#1A1A1A]">{name}</h2>
          <p className="text-[14px] text-[#666666]">{education}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-[#666666]">
            Appointment Fee:{" "}
            <span className="font-medium text-black">
              {consultationFee} Taka + Vat
            </span>
          </p>
        </div>
      </div>

      <button
        onClick={() => handleCancel(registrationNumber)}
        className="mt-2 text-[#F44336] border border-[#F44336] rounded-full px-6 py-1 text-sm 
font-medium hover:bg-[#ffe6e6] transition w-full my-2 cursor-pointer"
      >
        Cancel Appointment
      </button>
    </div>
  );
};

export default BookingCard;
