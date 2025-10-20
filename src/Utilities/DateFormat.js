const FomratedDate = (dateString) => {
    const date = new Date(dateString);
    const options = { day: "numeric", month: "long", year: "numeric" };
    const formattedDate = date.toLocaleDateString("en-GB", options);

    return formattedDate;
  };

  const convertTo12HourFormat = (timeString) => {
    const [hours, minutes, seconds] = timeString.split(":");
    let ampm = "AM";
    let adjustedHours = parseInt(hours);

    if (adjustedHours >= 12) {
      ampm = "PM";
      adjustedHours = adjustedHours - 12;
    }

    if (adjustedHours === 0) {
      adjustedHours = 12;
    }

    return `${adjustedHours}:${minutes}:${seconds} ${ampm}`;
  };
  export {convertTo12HourFormat,FomratedDate}