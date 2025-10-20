/* eslint-disable react/prop-types */
import { useState } from "react";
import { Calendar, dayjsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import dayjs from "dayjs";

const localizer = dayjsLocalizer(dayjs);

const MyCalendar = ({ Upcomingdata }) => {
  const [selectedEvent, setSelectedEvent] = useState(null); // To store the clicked event
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal visibility state
  console.log(Upcomingdata,'myEventsList-->');
  // Transform the data for react-big-calendar
  const myEventsList = Upcomingdata?.data?.
  event
    ?.filter((event) => {
      const eventDate = new Date(event?.event_date);
      console.log(event,'myEventsList-->');
      return !isNaN(eventDate.getTime());
    })
    .map((event) => ({
      title: event?.title,
      start: new Date(`${event?.event_date}T${event?.start_time}`),
      end: new Date(`${event?.event_date}T${event?.end_time}`),
      location: event?.location, // Include extra fields for modal
    }));

  // Handle event click
  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };
  const eventPropGetter = () => {
    return {
      className: "btn menu__btn menu__btn-up",
    };
  };
  return (
    <div className="p-3">
      <h3 className="text-center fs-1 my-3">UpComing Events</h3>
      <Calendar
        localizer={localizer}
        events={myEventsList}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
        onSelectEvent={handleSelectEvent} // Event click handler
        eventPropGetter={eventPropGetter} // Add custom classes
      />

      {/* Modal */}
      {isModalOpen && (
        <div className="modal" style={modalStyle}>
          <div className="modal-content" style={modalContentStyle}>
            <h4>{selectedEvent?.title}</h4>
            <p>
              <strong>Start:</strong> {selectedEvent?.start.toLocaleString()}
            </p>
            <p>
              <strong>End:</strong> {selectedEvent?.end.toLocaleString()}
            </p>
            <p>
              <strong>Location:</strong> {selectedEvent?.location || "N/A"}
            </p>
            <button onClick={closeModal} style={closeButtonStyle} className="btn menu__btn menu__btn-up mb-3 mx-3 mb-lg-0">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCalendar;

// Simple modal styling
const modalStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalContentStyle = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "8px",
  width: "400px",
  textAlign: "center",
};

const closeButtonStyle = {
  marginTop: "20px",
  padding: "10px 20px",
  backgroundColor: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};
