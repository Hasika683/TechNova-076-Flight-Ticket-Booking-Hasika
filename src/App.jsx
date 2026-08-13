import React, { useState } from "react";

function App() {
  const today = new Date().toISOString().split("T")[0];

  const cities = [
    "Hyderabad",
    "Delhi",
    "Mumbai",
    "Bangalore",
    "Chennai",
    "Kolkata",
    "Pune",
    "Goa",
    "Ahmedabad",
    "Jaipur",
    "Kochi",
    "Lucknow",
    "Chandigarh",
    "Bhopal",
    "Indore",
    "Patna",
    "Bhubaneswar",
    "Visakhapatnam",
    "Nagpur",
    "Amritsar",
    "Varanasi",
    "Srinagar",
    "Coimbatore",
    "Mangalore",
    "Guwahati",
  ];

  const flights = [
    {
      id: 1,
      airline: "IndiGo",
      logo: "🔵",
      from: "Hyderabad",
      to: "Delhi",
      depart: "06:15",
      arrive: "08:35",
      duration: "2h 20m",
      price: 4899,
    },
    {
      id: 2,
      airline: "Air India",
      logo: "🔴",
      from: "Hyderabad",
      to: "Delhi",
      depart: "09:20",
      arrive: "11:50",
      duration: "2h 30m",
      price: 5299,
    },
    {
      id: 3,
      airline: "Vistara",
      logo: "🟣",
      from: "Hyderabad",
      to: "Delhi",
      depart: "12:10",
      arrive: "14:35",
      duration: "2h 25m",
      price: 5799,
    },
    {
      id: 4,
      airline: "Akasa Air",
      logo: "🟠",
      from: "Hyderabad",
      to: "Delhi",
      depart: "15:30",
      arrive: "18:00",
      duration: "2h 30m",
      price: 4599,
    },
    {
      id: 5,
      airline: "IndiGo",
      logo: "🔵",
      from: "Hyderabad",
      to: "Delhi",
      depart: "19:10",
      arrive: "21:35",
      duration: "2h 25m",
      price: 4999,
    },
    {
      id: 6,
      airline: "Air India",
      logo: "🔴",
      from: "Hyderabad",
      to: "Delhi",
      depart: "21:00",
      arrive: "23:25",
      duration: "2h 25m",
      price: 5599,
    },

    {
      id: 7,
      airline: "IndiGo",
      logo: "🔵",
      from: "Hyderabad",
      to: "Mumbai",
      depart: "07:00",
      arrive: "08:40",
      duration: "1h 40m",
      price: 3499,
    },
    {
      id: 8,
      airline: "Air India",
      logo: "🔴",
      from: "Hyderabad",
      to: "Mumbai",
      depart: "10:30",
      arrive: "12:20",
      duration: "1h 50m",
      price: 3899,
    },
    {
      id: 9,
      airline: "Vistara",
      logo: "🟣",
      from: "Hyderabad",
      to: "Mumbai",
      depart: "14:15",
      arrive: "15:55",
      duration: "1h 40m",
      price: 4299,
    },

    {
      id: 10,
      airline: "Vistara",
      logo: "🟣",
      from: "Hyderabad",
      to: "Bangalore",
      depart: "08:15",
      arrive: "09:40",
      duration: "1h 25m",
      price: 2999,
    },
    {
      id: 11,
      airline: "IndiGo",
      logo: "🔵",
      from: "Hyderabad",
      to: "Bangalore",
      depart: "13:00",
      arrive: "14:25",
      duration: "1h 25m",
      price: 2799,
    },
    {
      id: 12,
      airline: "Air India",
      logo: "🔴",
      from: "Hyderabad",
      to: "Bangalore",
      depart: "18:20",
      arrive: "19:50",
      duration: "1h 30m",
      price: 3299,
    },

    {
      id: 13,
      airline: "Akasa Air",
      logo: "🟠",
      from: "Hyderabad",
      to: "Chennai",
      depart: "06:45",
      arrive: "08:05",
      duration: "1h 20m",
      price: 3199,
    },
    {
      id: 14,
      airline: "Air India",
      logo: "🔴",
      from: "Hyderabad",
      to: "Chennai",
      depart: "11:15",
      arrive: "12:45",
      duration: "1h 30m",
      price: 3599,
    },

    {
      id: 15,
      airline: "IndiGo",
      logo: "🔵",
      from: "Hyderabad",
      to: "Kolkata",
      depart: "05:50",
      arrive: "08:15",
      duration: "2h 25m",
      price: 4299,
    },
    {
      id: 16,
      airline: "Air India",
      logo: "🔴",
      from: "Hyderabad",
      to: "Kolkata",
      depart: "14:20",
      arrive: "16:55",
      duration: "2h 35m",
      price: 4799,
    },

    {
      id: 17,
      airline: "Vistara",
      logo: "🟣",
      from: "Hyderabad",
      to: "Pune",
      depart: "09:10",
      arrive: "10:35",
      duration: "1h 25m",
      price: 3099,
    },
    {
      id: 18,
      airline: "IndiGo",
      logo: "🔵",
      from: "Hyderabad",
      to: "Pune",
      depart: "17:00",
      arrive: "18:25",
      duration: "1h 25m",
      price: 2899,
    },

    {
      id: 19,
      airline: "IndiGo",
      logo: "🔵",
      from: "Hyderabad",
      to: "Goa",
      depart: "16:00",
      arrive: "17:30",
      duration: "1h 30m",
      price: 2899,
    },

    {
      id: 20,
      airline: "Akasa Air",
      logo: "🟠",
      from: "Hyderabad",
      to: "Ahmedabad",
      depart: "10:00",
      arrive: "12:00",
      duration: "2h",
      price: 3999,
    },

    {
      id: 21,
      airline: "IndiGo",
      logo: "🔵",
      from: "Delhi",
      to: "Mumbai",
      depart: "07:30",
      arrive: "09:40",
      duration: "2h 10m",
      price: 3699,
    },
    {
      id: 22,
      airline: "Air India",
      logo: "🔴",
      from: "Delhi",
      to: "Bangalore",
      depart: "10:15",
      arrive: "13:05",
      duration: "2h 50m",
      price: 4999,
    },
    {
      id: 23,
      airline: "IndiGo",
      logo: "🔵",
      from: "Mumbai",
      to: "Goa",
      depart: "09:00",
      arrive: "10:10",
      duration: "1h 10m",
      price: 2599,
    },
    {
      id: 24,
      airline: "Air India",
      logo: "🔴",
      from: "Mumbai",
      to: "Delhi",
      depart: "11:20",
      arrive: "13:35",
      duration: "2h 15m",
      price: 3999,
    },
    {
      id: 25,
      airline: "Vistara",
      logo: "🟣",
      from: "Mumbai",
      to: "Bangalore",
      depart: "15:00",
      arrive: "16:40",
      duration: "1h 40m",
      price: 3599,
    },
    {
      id: 26,
      airline: "IndiGo",
      logo: "🔵",
      from: "Bangalore",
      to: "Chennai",
      depart: "07:10",
      arrive: "08:10",
      duration: "1h",
      price: 2499,
    },
    {
      id: 27,
      airline: "Air India",
      logo: "🔴",
      from: "Bangalore",
      to: "Delhi",
      depart: "12:00",
      arrive: "14:45",
      duration: "2h 45m",
      price: 4799,
    },
    {
      id: 28,
      airline: "Vistara",
      logo: "🟣",
      from: "Chennai",
      to: "Kolkata",
      depart: "08:00",
      arrive: "10:20",
      duration: "2h 20m",
      price: 4199,
    },
    {
      id: 29,
      airline: "IndiGo",
      logo: "🔵",
      from: "Delhi",
      to: "Kolkata",
      depart: "16:00",
      arrive: "18:15",
      duration: "2h 15m",
      price: 3899,
    },
    {
      id: 30,
      airline: "Air India",
      logo: "🔴",
      from: "Kolkata",
      to: "Delhi",
      depart: "18:30",
      arrive: "20:50",
      duration: "2h 20m",
      price: 4099,
    },
  ];

  const [tripType, setTripType] = useState("Round Trip");

  const [from, setFrom] = useState("Hyderabad");
  const [to, setTo] = useState("Delhi");

  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const [passengers, setPassengers] = useState(1);

  const [searched, setSearched] = useState(false);

  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState("");

  const [showSeats, setShowSeats] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const [sortBy, setSortBy] = useState("price");
  const [airlineFilter, setAirlineFilter] = useState("All");

  const [showLogin, setShowLogin] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  /*
    MULTI CITY

    Example:

    Hyderabad
       ↓
    Mumbai
       ↓
    Delhi
       ↓
    Kolkata
  */

  const [multiCities, setMultiCities] = useState([
    {
      from: "Hyderabad",
      to: "Mumbai",
      date: "",
    },
    {
      from: "Mumbai",
      to: "Delhi",
      date: "",
    },
  ]);

  const [multiResults, setMultiResults] = useState([]);

  const addMultiCity = () => {
    if (multiCities.length >= 4) {
      alert("Maximum 4 flight legs allowed.");
      return;
    }

    const previousTo =
      multiCities[multiCities.length - 1].to;

    setMultiCities([
      ...multiCities,
      {
        from: previousTo,
        to: "Kolkata",
        date: "",
      },
    ]);
  };

  const removeMultiCity = (index) => {
    if (multiCities.length <= 2) {
      alert("Multi-city search needs at least 2 flight legs.");
      return;
    }

    setMultiCities(
      multiCities.filter((_, i) => i !== index)
    );
  };

  const updateMultiCity = (
    index,
    field,
    value
  ) => {
    const updated = [...multiCities];

    updated[index][field] = value;

    /*
      Automatically connect the previous
      destination with the next origin.
    */

    if (field === "to" && index + 1 < updated.length) {
      updated[index + 1].from = value;
    }

    setMultiCities(updated);
  };

  const searchMultiCity = () => {
    for (let i = 0; i < multiCities.length; i++) {
      const leg = multiCities[i];

      if (!leg.from || !leg.to || !leg.date) {
        alert(
          `Please complete Flight ${i + 1}.`
        );
        return;
      }

      if (leg.from === leg.to) {
        alert(
          `Flight ${i + 1}: Origin and destination cannot be the same.`
        );
        return;
      }
    }

    /*
      Find flights for every leg.
    */

    const results = multiCities.map(
      (leg) => {
        const matches = flights.filter(
          (flight) =>
            flight.from === leg.from &&
            flight.to === leg.to
        );

        return {
          ...leg,
          flights: matches,
        };
      }
    );

    setMultiResults(results);
    setSearched(true);

    setTimeout(() => {
      document
        .getElementById("multiResults")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  };

  const searchFlights = () => {
    if (from === to) {
      alert(
        "Origin and destination cannot be the same."
      );
      return;
    }

    if (!departure) {
      alert("Please select a departure date.");
      return;
    }

    if (
      tripType === "Round Trip" &&
      !returnDate
    ) {
      alert("Please select a return date.");
      return;
    }

    setSearched(true);

    setTimeout(() => {
      document
        .getElementById("flightResults")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  };

  const swapCities = () => {
    const temp = from;

    setFrom(to);
    setTo(temp);
  };

  let availableFlights = flights.filter(
    (flight) =>
      flight.from === from &&
      flight.to === to &&
      (airlineFilter === "All" ||
        flight.airline === airlineFilter)
  );

  if (sortBy === "price") {
    availableFlights.sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortBy === "high") {
    availableFlights.sort(
      (a, b) => b.price - a.price
    );
  }

  const selectFlight = (flight) => {
    setSelectedFlight(flight);
    setShowSeats(true);

    setTimeout(() => {
      document
        .getElementById("seatSection")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  };

  const bookFlight = () => {
    if (!selectedSeat) {
      alert("Please select a seat first.");
      return;
    }

    setShowSeats(false);
    setShowBooking(true);
  };

  const confirmBooking = () => {
    setShowBooking(false);
    setBookingSuccess(true);

    setTimeout(() => {
      document
        .getElementById("successSection")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  };

  const downloadTicket = () => {
    const bookingId =
      "FL" +
      Math.floor(
        100000 + Math.random() * 900000
      );

    const ticket = `
=================================================
              SKYFLY - FLIGHT TICKET
=================================================

BOOKING ID: ${bookingId}

AIRLINE: ${selectedFlight?.airline}
FLIGHT: SF-${selectedFlight?.id}25

FROM: ${from}
TO: ${to}

DATE: ${departure}

DEPARTURE: ${selectedFlight?.depart}
ARRIVAL: ${selectedFlight?.arrive}

DURATION: ${selectedFlight?.duration}

SEAT: ${selectedSeat}

PASSENGERS: ${passengers}

TOTAL: ₹${
      (selectedFlight?.price || 0) *
      passengers
    }

=================================================
              BOOKING CONFIRMED ✓
=================================================

Thank you for booking with SKYFLY!

Have a safe journey!
`;

    const blob = new Blob(
      [ticket],
      {
        type: "text/plain",
      }
    );

    const url =
      window.URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      `SkyFly-Ticket-${bookingId}.txt`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="app">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          ✈️ SKYFLY
        </div>

        <div className="navlinks">

          <a href="#home">
            Home
          </a>

          <a href="#flightResults">
            Flights
          </a>

          <a href="#features">
            Services
          </a>

        </div>

        <button
          className="loginBtn"
          onClick={() =>
            setShowLogin(true)
          }
        >
          {loggedIn
            ? "My Account"
            : "Login"}
        </button>

      </nav>

      {/* HERO */}

      <section
        className="hero"
        id="home"
      >

        <div className="heroContent">

          <p className="smallTitle">
            TRAVEL THE WORLD
          </p>

          <h1>
            Your journey
            <br />
            <span>
              starts here.
            </span>
          </h1>

          <p className="heroText">
            Search, compare and book
            flights at the best prices.
          </p>

        </div>

      </section>

      {/* SEARCH */}

      <section className="searchWrapper">

        <div className="searchBox">

          <div className="tripTabs">

            {[
              "Round Trip",
              "One Way",
              "Multi City",
            ].map((type) => (

              <button
                key={type}
                className={
                  tripType === type
                    ? "tripTab active"
                    : "tripTab"
                }
                onClick={() => {
                  setTripType(type);
                  setSearched(false);
                  setBookingSuccess(false);
                }}
              >
                {type}
              </button>

            ))}

          </div>

          {/* NORMAL SEARCH */}

          {tripType !==
            "Multi City" && (

            <div className="searchFields">

              <div className="field">

                <label>
                  FROM
                </label>

                <select
                  value={from}
                  onChange={(e) =>
                    setFrom(
                      e.target.value
                    )
                  }
                >

                  {cities.map(
                    (city) => (
                      <option
                        key={city}
                      >
                        {city}
                      </option>
                    )
                  )}

                </select>

                <small>
                  Departure city
                </small>

              </div>

              <button
                className="swap"
                onClick={
                  swapCities
                }
              >
                ⇄
              </button>

              <div className="field">

                <label>
                  TO
                </label>

                <select
                  value={to}
                  onChange={(e) =>
                    setTo(
                      e.target.value
                    )
                  }
                >

                  {cities.map(
                    (city) => (
                      <option
                        key={city}
                      >
                        {city}
                      </option>
                    )
                  )}

                </select>

                <small>
                  Destination city
                </small>

              </div>

              <div className="field">

                <label>
                  DEPARTURE
                </label>

                <input
                  type="date"
                  min={today}
                  value={departure}
                  onChange={(e) =>
                    setDeparture(
                      e.target.value
                    )
                  }
                />

                <small>
                  📅 Select date
                </small>

              </div>

              {tripType ===
                "Round Trip" && (

                <div className="field">

                  <label>
                    RETURN
                  </label>

                  <input
                    type="date"
                    min={
                      departure ||
                      today
                    }
                    value={
                      returnDate
                    }
                    onChange={(e) =>
                      setReturnDate(
                        e.target.value
                      )
                    }
                  />

                  <small>
                    📅 Select return
                    date
                  </small>

                </div>

              )}

              <div className="field">

                <label>
                  PASSENGERS
                </label>

                <select
                  value={
                    passengers
                  }
                  onChange={(e) =>
                    setPassengers(
                      Number(
                        e.target.value
                      )
                    )
                  }
                >

                  <option value={1}>
                    1 Passenger
                  </option>

                  <option value={2}>
                    2 Passengers
                  </option>

                  <option value={3}>
                    3 Passengers
                  </option>

                  <option value={4}>
                    4 Passengers
                  </option>

                  <option value={5}>
                    5 Passengers
                  </option>

                  <option value={6}>
                    6 Passengers
                  </option>

                </select>

              </div>

              <button
                className="searchBtn"
                onClick={
                  searchFlights
                }
              >

                Search Flights

                <span>
                  →
                </span>

              </button>

            </div>

          )}

          {/* ONE WAY */}

          {tripType ===
            "One Way" && (

            <div className="oneWayInfo">

              ✈️ One-way flight selected
              — return date is not
              required.

            </div>

          )}

          {/* MULTI CITY */}

          {tripType ===
            "Multi City" && (

            <div className="multiCityBox">

              <div className="multiCityHeader">

                <div className="multiCityIcon">
                  ✈️
                </div>

                <div>

                  <h2>
                    Multi-City Journey
                  </h2>

                  <p>
                    Book connecting
                    flights across
                    multiple cities
                  </p>

                </div>

              </div>

              <div className="routeExplanation">

                <span>
                  {multiCities[0].from}
                </span>

                {multiCities.map(
                  (leg, index) => (

                    <React.Fragment
                      key={index}
                    >

                      <b>→</b>

                      <span>
                        {leg.to}
                      </span>

                    </React.Fragment>

                  )
                )}

              </div>

              <div className="multiLegs">

                {multiCities.map(
                  (leg, index) => (

                    <div
                      className="multiLeg"
                      key={index}
                    >

                      <div className="legNumber">

                        <span>
                          FLIGHT
                        </span>

                        <strong>
                          {index + 1}
                        </strong>

                      </div>

                      <div className="multiField">

                        <label>
                          FROM
                        </label>

                        <select
                          value={
                            leg.from
                          }
                          onChange={(e) =>
                            updateMultiCity(
                              index,
                              "from",
                              e.target.value
                            )
                          }
                        >

                          {cities.map(
                            (city) => (
                              <option
                                key={
                                  city
                                }
                              >
                                {
                                  city
                                }
                              </option>
                            )
                          )}

                        </select>

                      </div>

                      <div className="multiArrow">
                        →
                      </div>

                      <div className="multiField">

                        <label>
                          TO
                        </label>

                        <select
                          value={
                            leg.to
                          }
                          onChange={(e) =>
                            updateMultiCity(
                              index,
                              "to",
                              e.target.value
                            )
                          }
                        >

                          {cities.map(
                            (city) => (
                              <option
                                key={
                                  city
                                }
                              >
                                {
                                  city
                                }
                              </option>
                            )
                          )}

                        </select>

                      </div>

                      <div className="multiField dateMulti">

                        <label>
                          DATE
                        </label>

                        <input
                          type="date"
                          min={today}
                          value={
                            leg.date
                          }
                          onChange={(e) =>
                            updateMultiCity(
                              index,
                              "date",
                              e.target.value
                            )
                          }
                        />

                      </div>

                      {multiCities.length >
                        2 && (

                        <button
                          className="removeLeg"
                          onClick={() =>
                            removeMultiCity(
                              index
                            )
                          }
                        >
                          ×
                        </button>

                      )}

                    </div>

                  )
                )}

              </div>

              <div className="multiActions">

                <button
                  className="addCityBtn"
                  onClick={
                    addMultiCity
                  }
                >
                  + Add Another City
                </button>

                <button
                  className="multiSearchBtn"
                  onClick={
                    searchMultiCity
                  }
                >
                  Search Connecting
                  Flights →
                </button>

              </div>

              <div className="multiBottom">

                <span>
                  ✓ 2–4 flight legs
                </span>

                <span>
                  ✓ Different dates
                </span>

                <span>
                  ✓ Connected destinations
                </span>

              </div>

            </div>

          )}

        </div>

      </section>

      {/* FEATURES */}

      <section
        className="features"
        id="features"
      >

        <div className="featureCard">

          <div className="featureIcon">
            🔎
          </div>

          <h2>
            Compare flights
          </h2>

          <p>
            Find the best flights,
            timings and fares.
          </p>

        </div>

        <div className="featureCard">

          <div className="featureIcon">
            💺
          </div>

          <h2>
            Choose your seat
          </h2>

          <p>
            Pick your preferred
            seat before booking.
          </p>

        </div>

        <div className="featureCard">

          <div className="featureIcon">
            🔒
          </div>

          <h2>
            Secure booking
          </h2>

          <p>
            Your booking information
            stays protected.
          </p>

        </div>

      </section>

      {/* MULTI CITY RESULTS */}

      {tripType ===
        "Multi City" &&
        multiResults.length > 0 && (

        <section
          className="multiResults"
          id="multiResults"
        >

          <div className="multiResultsHeader">

            <p className="sectionLabel">
              MULTI-CITY ITINERARY
            </p>

            <h2>
              Your Connecting Journey
            </h2>

            <p>
              Select one flight for each
              leg of your journey.
            </p>

          </div>

          <div className="journeyLine">

            {multiResults.map(
              (leg, index) => (

                <div
                  className="journeyPoint"
                  key={index}
                >

                  <div className="pointCircle">
                    {index + 1}
                  </div>

                  <strong>
                    {leg.from}
                  </strong>

                  {index ===
                    multiResults.length -
                      1 && (
                    <>
                      <span>
                        →
                      </span>

                      <strong>
                        {leg.to}
                      </strong>
                    </>
                  )}

                </div>

              )
            )}

          </div>

          <div className="multiResultList">

            {multiResults.map(
              (leg, legIndex) => (

                <div
                  className="legResult"
                  key={legIndex}
                >

                  <div className="legResultHeader">

                    <div>

                      <span>
                        FLIGHT LEG{" "}
                        {legIndex + 1}
                      </span>

                      <h3>
                        {leg.from}
                        {" → "}
                        {leg.to}
                      </h3>

                    </div>

                    <div>
                      📅 {leg.date}
                    </div>

                  </div>

                  {leg.flights.length ===
                    0 ? (

                    <div className="noFlight">

                      ❌ No direct flight
                      found for this
                      route.

                    </div>

                  ) : (

                    leg.flights.map(
                      (flight) => (

                        <div
                          className="multiFlightCard"
                          key={
                            flight.id
                          }
                        >

                          <div className="airline">

                            <div className="airlineLogo">
                              {
                                flight.logo
                              }
                            </div>

                            <div>

                              <strong>
                                {
                                  flight.airline
                                }
                              </strong>

                              <small>
                                SF-
                                {
                                  flight.id
                                }25
                              </small>

                            </div>

                          </div>

                          <div className="time">

                            <strong>
                              {
                                flight.depart
                              }
                            </strong>

                            <span>
                              {
                                flight.from
                              }
                            </span>

                          </div>

                          <div className="duration">

                            <span>
                              {
                                flight.duration
                              }
                            </span>

                            <div className="line">
                              ─────✈─────
                            </div>

                            <small>
                              Non-stop
                            </small>

                          </div>

                          <div className="time">

                            <strong>
                              {
                                flight.arrive
                              }
                            </strong>

                            <span>
                              {
                                flight.to
                              }
                            </span>

                          </div>

                          <div className="price">

                            <strong>
                              ₹
                              {
                                flight.price.toLocaleString()
                              }
                            </strong>

                            <span>
                              per person
                            </span>

                          </div>

                          <button
                            className="selectBtn"
                            onClick={() =>
                              selectFlight(
                                flight
                              )
                            }
                          >
                            Select
                          </button>

                        </div>

                      )
                    )

                  )}

                </div>

              )
            )}

          </div>

        </section>

      )}

      {/* NORMAL RESULTS */}

      {searched &&
        tripType !==
          "Multi City" && (

        <section
          className="results"
          id="flightResults"
        >

          <div className="resultsHeader">

            <div>

              <p className="sectionLabel">
                AVAILABLE FLIGHTS
              </p>

              <h2>
                {from}
                {" → "}
                {to}
              </h2>

              <p className="resultDate">
                📅 {departure}

                {tripType ===
                  "Round Trip" &&
                  ` • Return: ${returnDate}`}
              </p>

            </div>

            <div className="filters">

              <select
                value={
                  airlineFilter
                }
                onChange={(e) =>
                  setAirlineFilter(
                    e.target.value
                  )
                }
              >

                <option>
                  All
                </option>

                <option>
                  IndiGo
                </option>

                <option>
                  Air India
                </option>

                <option>
                  Vistara
                </option>

                <option>
                  Akasa Air
                </option>

              </select>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value
                  )
                }
              >

                <option value="price">
                  Lowest Price
                </option>

                <option value="high">
                  Highest Price
                </option>

              </select>

            </div>

          </div>

          <p className="flightCount">
            {availableFlights.length}
            {" "}
            flights available
          </p>

          <div className="flightList">

            {availableFlights.map(
              (flight) => (

                <div
                  className="flightCard"
                  key={flight.id}
                >

                  <div className="airline">

                    <div className="airlineLogo">
                      {flight.logo}
                    </div>

                    <div>

                      <strong>
                        {
                          flight.airline
                        }
                      </strong>

                      <small>
                        SF-
                        {flight.id}
                        25
                      </small>

                    </div>

                  </div>

                  <div className="time">

                    <strong>
                      {
                        flight.depart
                      }
                    </strong>

                    <span>
                      {flight.from}
                    </span>

                  </div>

                  <div className="duration">

                    <span>
                      {
                        flight.duration
                      }
                    </span>

                    <div className="line">
                      ─────✈─────
                    </div>

                    <small>
                      Non-stop
                    </small>

                  </div>

                  <div className="time">

                    <strong>
                      {
                        flight.arrive
                      }
                    </strong>

                    <span>
                      {flight.to}
                    </span>

                  </div>

                  <div className="price">

                    <small>
                      From
                    </small>

                    <strong>
                      ₹
                      {
                        flight.price.toLocaleString()
                      }
                    </strong>

                    <span>
                      per person
                    </span>

                  </div>

                  <button
                    className="selectBtn"
                    onClick={() =>
                      selectFlight(
                        flight
                      )
                    }
                  >
                    Select
                  </button>

                </div>

              )
            )}

          </div>

        </section>

      )}

      {/* SEAT SELECTION */}

      {showSeats &&
        selectedFlight && (

        <section
          className="seatSection"
          id="seatSection"
        >

          <div className="seatContainer">

            <div className="seatInfo">

              <p className="sectionLabel">
                SELECT YOUR SEAT
              </p>

              <h2>
                Choose your preferred
                seat
              </h2>

              <div className="selectedFlightSummary">

                <strong>
                  {
                    selectedFlight.airline
                  }
                </strong>

                <span>
                  {
                    selectedFlight.depart
                  }
                  {" → "}
                  {
                    selectedFlight.arrive
                  }
                </span>

                <span>
                  {from}
                  {" → "}
                  {to}
                </span>

              </div>

              <p className="seatSelected">

                Selected seat:

                <strong>
                  {selectedSeat
                    ? ` ${selectedSeat}`
                    : " None"}
                </strong>

              </p>

              <button
                className="continueBtn"
                onClick={
                  bookFlight
                }
              >
                Continue to Booking →
              </button>

            </div>

            <div className="airplane">

              <div className="cockpit">
                ✈️
              </div>

              <div className="seatGrid">

                {Array.from(
                  { length: 30 },
                  (_, i) => {

                    const seatName =
                      `${String.fromCharCode(
                        65 +
                          (i %
                            6)
                      )}${Math.floor(
                        i / 6
                      ) + 1}`;

                    return (

                      <button
                        key={i}
                        className={
                          selectedSeat ===
                          seatName
                            ? "seat selected"
                            : "seat"
                        }
                        onClick={() =>
                          setSelectedSeat(
                            seatName
                          )
                        }
                      >
                        {seatName}
                      </button>

                    );

                  }
                )}

              </div>

            </div>

          </div>

        </section>

      )}

      {/* BOOKING MODAL */}

      {showBooking &&
        selectedFlight && (

        <div className="modalOverlay">

          <div className="bookingModal">

            <button
              className="closeModal"
              onClick={() =>
                setShowBooking(
                  false
                )
              }
            >
              ×
            </button>

            <div className="modalIcon">
              ✈️
            </div>

            <p className="sectionLabel">
              BOOKING SUMMARY
            </p>

            <h2>
              Review your booking
            </h2>

            <div className="bookingDetails">

              <div>

                <span>
                  Airline
                </span>

                <strong>
                  {
                    selectedFlight.airline
                  }
                </strong>

              </div>

              <div>

                <span>
                  Route
                </span>

                <strong>
                  {from}
                  {" → "}
                  {to}
                </strong>

              </div>

              <div>

                <span>
                  Departure
                </span>

                <strong>
                  {departure}
                </strong>

              </div>

              {tripType ===
                "Round Trip" && (

                <div>

                  <span>
                    Return
                  </span>

                  <strong>
                    {returnDate}
                  </strong>

                </div>

              )}

              <div>

                <span>
                  Seat
                </span>

                <strong>
                  {selectedSeat}
                </strong>

              </div>

              <div>

                <span>
                  Passengers
                </span>

                <strong>
                  {passengers}
                </strong>

              </div>

              <div className="total">

                <span>
                  Total Amount
                </span>

                <strong>
                  ₹
                  {(
                    selectedFlight.price *
                    passengers
                  ).toLocaleString()}
                </strong>

              </div>

            </div>

            <button
              className="confirmBtn"
              onClick={
                confirmBooking
              }
            >
              Confirm & Book ✈️
            </button>

          </div>

        </div>

      )}

      {/* SUCCESS */}

      {bookingSuccess &&
        selectedFlight && (

        <section
          className="successSection"
          id="successSection"
        >

          <div className="successCard">

            <div className="successIcon">
              ✓
            </div>

            <p className="sectionLabel">
              BOOKING CONFIRMED
            </p>

            <h1>
              Your flight is booked!
            </h1>

            <p className="successText">
              Your booking has been
              successfully confirmed.
              Have a safe journey!
            </p>

            <div className="ticket">

              <div className="ticketTop">

                <div>

                  <span>
                    FROM
                  </span>

                  <strong>
                    {from}
                  </strong>

                </div>

                <div className="ticketPlane">
                  ✈
                </div>

                <div>

                  <span>
                    TO
                  </span>

                  <strong>
                    {to}
                  </strong>

                </div>

              </div>

              <div className="ticketDetails">

                <div>

                  <span>
                    Airline
                  </span>

                  <strong>
                    {
                      selectedFlight.airline
                    }
                  </strong>

                </div>

                <div>

                  <span>
                    Date
                  </span>

                  <strong>
                    {departure}
                  </strong>

                </div>

                <div>

                  <span>
                    Time
                  </span>

                  <strong>
                    {
                      selectedFlight.depart
                    }
                  </strong>

                </div>

                <div>

                  <span>
                    Seat
                  </span>

                  <strong>
                    {selectedSeat}
                  </strong>

                </div>

              </div>

            </div>

            <button
              className="downloadBtn"
              onClick={
                downloadTicket
              }
            >
              ⬇ Download Ticket
            </button>

            <p className="downloadHint">
              Your ticket will be
              downloaded to your
              computer.
            </p>

          </div>

        </section>

      )}

      {/* LOGIN */}

      {showLogin && (

        <div className="loginOverlay">

          <div className="loginModal">

            <button
              className="loginClose"
              onClick={() =>
                setShowLogin(
                  false
                )
              }
            >
              ×
            </button>

            <div className="loginIcon">
              ✈️
            </div>

            <h2>
              Welcome to SkyFly
            </h2>

            <p className="loginSubtitle">
              Login to manage your
              flights and bookings
            </p>

            <div className="loginForm">

              <label>
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
              />

              <label>
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
              />

              <div className="loginOptions">

                <label className="remember">

                  <input
                    type="checkbox"
                  />

                  Remember me

                </label>

                <button
                  className="forgotBtn"
                  onClick={() =>
                    alert(
                      "Password reset feature coming soon!"
                    )
                  }
                >
                  Forgot Password?
                </button>

              </div>

              <button
                className="loginSubmit"
                onClick={() => {
                  setLoggedIn(
                    true
                  );

                  setShowLogin(
                    false
                  );
                }}
              >
                Login →
              </button>

            </div>

            <div className="divider">
              OR
            </div>

            <button
              className="googleLogin"
              onClick={() => {
                setLoggedIn(
                  true
                );

                setShowLogin(
                  false
                );
              }}
            >
              🌐 Continue with Google
            </button>

            <p className="signupText">

              Don't have an account?

              <button
                onClick={() =>
                  alert(
                    "Create Account feature coming soon!"
                  )
                }
              >
                Create Account
              </button>

            </p>

          </div>

        </div>

      )}

      {/* FOOTER */}

      <footer>

        <div className="footerLogo">
          ✈️ SKYFLY
        </div>

        <p>
          Your journey begins with us.
        </p>

        <p className="copyright">
          © 2026 SkyFly. All rights reserved.
        </p>

      </footer>

      {/* CSS */}

      <style>{`

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: Arial, Helvetica, sans-serif;
          background: #f4f7fc;
          color: #101d35;
        }

        button,
        input,
        select {
          font-family: inherit;
        }

        /* NAVBAR */

        .navbar {
          height: 75px;
          padding: 0 6%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: white;
          position: relative;
          z-index: 10;
          box-shadow:
            0 2px 12px rgba(0,0,0,.05);
        }

        .logo {
          font-size: 25px;
          font-weight: 800;
          color: #1769df;
        }

        .navlinks {
          display: flex;
          gap: 40px;
        }

        .navlinks a {
          text-decoration: none;
          color: #52627a;
          font-weight: 600;
        }

        .navlinks a:hover {
          color: #1769df;
        }

        .loginBtn {
          border: 0;
          background: #1769df;
          color: white;
          padding: 12px 25px;
          border-radius: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        /* HERO */

        .hero {
          min-height: 365px;
          background:
            linear-gradient(
              100deg,
              rgba(7,42,91,.95),
              rgba(23,105,223,.60),
              rgba(255,255,255,.15)
            ),
            url(
              "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=80"
            );
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          padding: 40px 7%;
        }

        .heroContent {
          color: white;
        }

        .smallTitle {
          font-size: 14px;
          letter-spacing: 3px;
          font-weight: 700;
          margin-bottom: 15px;
        }

        .hero h1 {
          font-size: 65px;
          line-height: 1.05;
          margin-bottom: 25px;
        }

        .hero h1 span {
          color: #75b2ff;
        }

        .heroText {
          font-size: 22px;
        }

        /* SEARCH */

        .searchWrapper {
          padding: 0 3%;
          margin-top: -100px;
          position: relative;
          z-index: 5;
        }

        .searchBox {
          background: white;
          border-radius: 22px;
          padding: 30px;
          max-width: 1250px;
          margin: auto;
          box-shadow:
            0 20px 50px rgba(17,45,85,.15);
        }

        .tripTabs {
          display: flex;
          gap: 12px;
          margin-bottom: 30px;
        }

        .tripTab {
          border: 0;
          background: #edf1f7;
          padding: 14px 25px;
          border-radius: 11px;
          font-size: 16px;
          cursor: pointer;
          color: #516078;
          font-weight: 600;
        }

        .tripTab.active {
          background: #e1edff;
          color: #1462d7;
        }

        .searchFields {
          display: grid;
          grid-template-columns:
            1fr 45px 1fr 1fr 1fr .8fr 1.1fr;
          gap: 12px;
          align-items: center;
        }

        .field {
          border: 1px solid #d7dfeb;
          border-radius: 14px;
          padding: 15px;
          min-height: 105px;
          background: white;
        }

        .field label {
          display: block;
          color: #6e7d95;
          font-size: 13px;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .field select,
        .field input {
          border: 0;
          outline: 0;
          width: 100%;
          font-size: 16px;
          color: #111c30;
          background: white;
        }

        .field input[type="date"]::-webkit-calendar-picker-indicator {
          cursor: pointer;
        }

        .field small {
          display: block;
          margin-top: 8px;
          color: #8290a7;
          font-size: 11px;
        }

        .swap {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 0;
          background: #1769df;
          color: white;
          font-size: 22px;
          cursor: pointer;
        }

        .searchBtn {
          height: 85px;
          border: 0;
          border-radius: 14px;
          background: #1769df;
          color: white;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
        }

        .searchBtn span {
          display: block;
          font-size: 20px;
          margin-top: 5px;
        }

        .oneWayInfo {
          margin-top: 20px;
          background: #eef6ff;
          color: #1769df;
          padding: 14px;
          border-radius: 10px;
          font-weight: 600;
        }

        /* MULTI CITY */

        .multiCityBox {
          margin-top: 10px;
          padding: 28px;
          background: #f4f8ff;
          border: 2px solid #d5e4f8;
          border-radius: 18px;
          color: #15243d;
        }

        .multiCityHeader {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .multiCityIcon {
          width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1769df;
          color: white;
          border-radius: 14px;
          font-size: 25px;
        }

        .multiCityHeader h2 {
          color: #101d35;
          font-size: 23px;
          margin-bottom: 5px;
        }

        .multiCityHeader p {
          color: #5e6e86;
          font-size: 14px;
        }

        .routeExplanation {
          background: white;
          border: 1px solid #d4e0ef;
          border-radius: 14px;
          padding: 18px;
          margin-bottom: 20px;
          display: flex;
          gap: 15px;
          align-items: center;
          flex-wrap: wrap;
        }

        .routeExplanation span {
          background: #eaf3ff;
          color: #1769df;
          padding: 9px 14px;
          border-radius: 20px;
          font-weight: 800;
        }

        .routeExplanation b {
          color: #1769df;
          font-size: 20px;
        }

        .multiLegs {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .multiLeg {
          display: grid;
          grid-template-columns:
            70px 1fr 40px 1fr 1fr 40px;
          gap: 10px;
          align-items: center;
          background: white;
          border: 1px solid #ccd9e9;
          border-radius: 14px;
          padding: 12px;
        }

        .legNumber {
          text-align: center;
          color: #1769df;
        }

        .legNumber span {
          display: block;
          font-size: 9px;
          font-weight: 800;
        }

        .legNumber strong {
          font-size: 25px;
        }

        .multiField {
          background: white;
          border: 1px solid #ccd8e8;
          border-radius: 10px;
          padding: 12px;
        }

        .multiField label {
          display: block;
          color: #40536d;
          font-size: 10px;
          font-weight: 900;
          margin-bottom: 7px;
        }

        .multiField select,
        .multiField input {
          width: 100%;
          border: 0;
          outline: 0;
          color: #101d35;
          background: white;
          font-size: 14px;
          font-weight: 600;
        }

        .multiArrow {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #1769df;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .removeLeg {
          width: 32px;
          height: 32px;
          border: 0;
          border-radius: 50%;
          background: #ffe9e9;
          color: #e53935;
          font-size: 22px;
          cursor: pointer;
        }

        .multiActions {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin-top: 20px;
        }

        .addCityBtn {
          border: 2px dashed #1769df;
          color: #1769df;
          background: white;
          padding: 14px 22px;
          border-radius: 10px;
          font-weight: 800;
          cursor: pointer;
        }

        .multiSearchBtn {
          border: 0;
          background: #1769df;
          color: white;
          padding: 14px 28px;
          border-radius: 10px;
          font-weight: 800;
          cursor: pointer;
        }

        .multiBottom {
          display: flex;
          gap: 25px;
          flex-wrap: wrap;
          margin-top: 18px;
          padding-top: 18px;
          border-top: 1px solid #d7e2f0;
          color: #40536d;
          font-size: 13px;
          font-weight: 600;
        }

        .multiBottom span:first-child {
          color: #16834b;
        }

        /* FEATURES */

        .features {
          max-width: 1180px;
          margin: 80px auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 30px;
        }

        .featureCard {
          background: white;
          border: 1px solid #e2e8f1;
          border-radius: 20px;
          padding: 40px 25px;
          text-align: center;
        }

        .featureIcon {
          font-size: 38px;
          margin-bottom: 20px;
        }

        .featureCard h2 {
          margin-bottom: 12px;
        }

        .featureCard p {
          color: #71819a;
          line-height: 1.5;
        }

        /* MULTI RESULTS */

        .multiResults {
          max-width: 1180px;
          margin: 60px auto;
          padding: 30px 20px;
        }

        .multiResultsHeader {
          margin-bottom: 30px;
        }

        .multiResultsHeader h2 {
          font-size: 36px;
          margin-bottom: 8px;
        }

        .multiResultsHeader p:not(.sectionLabel) {
          color: #71819a;
        }

        .journeyLine {
          display: flex;
          align-items: center;
          gap: 12px;
          background: white;
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 25px;
          border: 1px solid #dce5f0;
          overflow-x: auto;
        }

        .journeyPoint {
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
        }

        .pointCircle {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #1769df;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
        }

        .legResult {
          background: #f4f8ff;
          border: 1px solid #d6e2f0;
          border-radius: 18px;
          padding: 20px;
          margin-bottom: 20px;
        }

        .legResultHeader {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .legResultHeader span {
          color: #1769df;
          font-size: 11px;
          font-weight: 800;
        }

        .legResultHeader h3 {
          font-size: 22px;
          margin-top: 5px;
        }

        .multiFlightCard {
          background: white;
          border: 1px solid #dfe6ef;
          border-radius: 15px;
          padding: 20px;
          display: grid;
          grid-template-columns:
            1.2fr .7fr 1fr .7fr .8fr .7fr;
          gap: 15px;
          align-items: center;
          margin-top: 10px;
        }

        .noFlight {
          background: white;
          padding: 20px;
          border-radius: 12px;
          color: #c0392b;
        }

        /* NORMAL RESULTS */

        .results {
          max-width: 1180px;
          margin: 50px auto;
          padding: 30px 20px;
        }

        .resultsHeader {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .sectionLabel {
          color: #1769df;
          font-size: 13px;
          letter-spacing: 2px;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .resultsHeader h2 {
          font-size: 34px;
          margin-bottom: 7px;
        }

        .resultDate {
          color: #71819a;
        }

        .filters {
          display: flex;
          gap: 10px;
        }

        .filters select {
          padding: 12px 15px;
          border: 1px solid #d5deeb;
          border-radius: 10px;
          background: white;
        }

        .flightCount {
          color: #71819a;
          margin-bottom: 15px;
        }

        .flightList {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .flightCard {
          background: white;
          border: 1px solid #e0e6ef;
          border-radius: 18px;
          padding: 25px;
          display: grid;
          grid-template-columns:
            1.3fr .8fr 1fr .8fr 1fr .8fr;
          align-items: center;
          gap: 20px;
        }

        .airline {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .airlineLogo {
          font-size: 30px;
        }

        .airline strong,
        .airline small {
          display: block;
        }

        .airline small {
          color: #8a98ad;
          margin-top: 4px;
        }

        .time strong {
          display: block;
          font-size: 23px;
        }

        .time span {
          color: #73829a;
          font-size: 13px;
        }

        .duration {
          text-align: center;
          color: #6d7b92;
        }

        .line {
          font-size: 12px;
          margin: 7px 0;
          color: #1769df;
        }

        .price {
          text-align: right;
        }

        .price small,
        .price span {
          display: block;
          color: #8a98ad;
        }

        .price strong {
          font-size: 22px;
        }

        .selectBtn {
          border: 0;
          background: #1769df;
          color: white;
          padding: 13px 20px;
          border-radius: 10px;
          font-weight: 800;
          cursor: pointer;
        }

        /* SEATS */

        .seatSection {
          background: #eef4fc;
          padding: 70px 20px;
        }

        .seatContainer {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .seatInfo h2 {
          font-size: 38px;
          margin-bottom: 25px;
        }

        .selectedFlightSummary {
          background: white;
          padding: 20px;
          border-radius: 15px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .seatSelected {
          margin-bottom: 20px;
          color: #596a84;
        }

        .continueBtn {
          background: #1769df;
          color: white;
          border: 0;
          border-radius: 11px;
          padding: 15px 25px;
          font-weight: 800;
          cursor: pointer;
        }

        .airplane {
          background: white;
          border-radius: 50px 50px 35px 35px;
          padding: 30px;
        }

        .cockpit {
          text-align: center;
          font-size: 35px;
          margin-bottom: 20px;
        }

        .seatGrid {
          display: grid;
          grid-template-columns: repeat(6,1fr);
          gap: 10px;
        }

        .seat {
          height: 42px;
          border: 0;
          border-radius: 7px;
          background: #dce9f9;
          color: #1769df;
          font-weight: 700;
          cursor: pointer;
        }

        .seat.selected {
          background: #1769df;
          color: white;
        }

        /* MODALS */

        .modalOverlay,
        .loginOverlay {
          position: fixed;
          inset: 0;
          background: rgba(8,20,40,.65);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 100;
          padding: 20px;
        }

        .bookingModal,
        .loginModal {
          background: white;
          width: 100%;
          max-width: 550px;
          border-radius: 25px;
          padding: 40px;
          position: relative;
        }

        .closeModal,
        .loginClose {
          position: absolute;
          right: 20px;
          top: 18px;
          border: 0;
          background: #eef2f7;
          width: 35px;
          height: 35px;
          border-radius: 50%;
          font-size: 22px;
          cursor: pointer;
        }

        .modalIcon,
        .loginIcon {
          font-size: 45px;
          margin-bottom: 15px;
        }

        .bookingModal h2,
        .loginModal h2 {
          font-size: 30px;
          margin-bottom: 25px;
        }

        .bookingDetails {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .bookingDetails div {
          background: #f6f8fc;
          padding: 15px;
          border-radius: 10px;
        }

        .bookingDetails span {
          display: block;
          color: #77859b;
          font-size: 12px;
          margin-bottom: 5px;
        }

        .bookingDetails .total {
          grid-column: 1 / -1;
          background: #eaf3ff;
        }

        .bookingDetails .total strong {
          font-size: 25px;
          color: #1769df;
        }

        .confirmBtn,
        .loginSubmit {
          width: 100%;
          margin-top: 25px;
          padding: 16px;
          background: #1769df;
          color: white;
          border: 0;
          border-radius: 11px;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
        }

        /* SUCCESS */

        .successSection {
          padding: 90px 20px;
          background: #f0f7ff;
        }

        .successCard {
          max-width: 700px;
          margin: auto;
          background: white;
          padding: 50px;
          border-radius: 25px;
          text-align: center;
        }

        .successIcon {
          width: 80px;
          height: 80px;
          margin: auto auto 25px;
          background: #dff8e8;
          color: #1a9b51;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 45px;
          font-weight: 900;
        }

        .successCard h1 {
          font-size: 38px;
          margin-bottom: 15px;
        }

        .successText {
          color: #71819a;
          margin-bottom: 30px;
        }

        .ticket {
          text-align: left;
          border: 2px dashed #cbd7e8;
          border-radius: 18px;
          padding: 25px;
          margin-bottom: 25px;
        }

        .ticketTop {
          display: grid;
          grid-template-columns: 1fr 80px 1fr;
          align-items: center;
          text-align: center;
          padding-bottom: 25px;
          border-bottom: 1px dashed #d2dbe8;
        }

        .ticketTop span,
        .ticketDetails span {
          display: block;
          color: #8290a6;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .ticketTop strong {
          font-size: 22px;
        }

        .ticketPlane {
          font-size: 30px;
          color: #1769df;
        }

        .ticketDetails {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 15px;
          padding-top: 20px;
        }

        .downloadBtn {
          width: 100%;
          padding: 17px;
          background: #1769df;
          color: white;
          border: 0;
          border-radius: 12px;
          font-size: 17px;
          font-weight: 800;
          cursor: pointer;
        }

        .downloadHint {
          margin-top: 12px;
          color: #8290a6;
          font-size: 13px;
        }

        /* LOGIN */

        .loginIcon {
          width: 65px;
          height: 65px;
          background: #e7f0ff;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .loginSubtitle {
          color: #71819a;
          margin-bottom: 28px;
        }

        .loginForm {
          display: flex;
          flex-direction: column;
        }

        .loginForm > label {
          font-size: 13px;
          font-weight: 700;
          color: #4f6078;
          margin-bottom: 7px;
        }

        .loginForm input[type="email"],
        .loginForm input[type="password"] {
          width: 100%;
          height: 48px;
          border: 1px solid #d5deeb;
          border-radius: 10px;
          padding: 0 14px;
          font-size: 15px;
          outline: none;
          margin-bottom: 18px;
        }

        .loginOptions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 22px;
        }

        .remember {
          display: flex !important;
          align-items: center;
          gap: 7px;
          font-size: 13px !important;
          font-weight: 500 !important;
        }

        .forgotBtn {
          border: 0;
          background: none;
          color: #1769df;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        .divider {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 25px 0;
          color: #9aa6b8;
          font-size: 12px;
        }

        .googleLogin {
          width: 100%;
          height: 48px;
          border: 1px solid #d5deeb;
          border-radius: 10px;
          background: white;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
        }

        .signupText {
          text-align: center;
          margin-top: 25px;
          color: #71819a;
          font-size: 14px;
        }

        .signupText button {
          border: none;
          background: none;
          color: #1769df;
          font-weight: 800;
          cursor: pointer;
          margin-left: 5px;
        }

        /* FOOTER */

        footer {
          background: #0b1c35;
          color: white;
          text-align: center;
          padding: 50px 20px;
        }

        .footerLogo {
          font-size: 25px;
          font-weight: 800;
          margin-bottom: 10px;
        }

        footer p {
          color: #aebbd0;
          margin-bottom: 12px;
        }

        .copyright {
          font-size: 13px;
        }

        /* RESPONSIVE */

        @media(max-width:1050px) {

          .searchFields {
            grid-template-columns:
              1fr 1fr;
          }

          .swap {
            display: none;
          }

          .multiLeg {
            grid-template-columns:
              60px 1fr 1fr 1fr 40px;
          }

          .multiArrow {
            display: none;
          }

          .flightCard,
          .multiFlightCard {
            grid-template-columns:
              1fr 1fr 1fr;
          }

        }

        @media(max-width:750px) {

          .navlinks {
            display: none;
          }

          .hero h1 {
            font-size: 45px;
          }

          .features {
            grid-template-columns: 1fr;
          }

          .searchFields {
            grid-template-columns: 1fr;
          }

          .multiLeg {
            grid-template-columns: 1fr;
          }

          .multiActions {
            flex-direction: column;
          }

          .multiSearchBtn,
          .addCityBtn {
            width: 100%;
          }

          .flightCard,
          .multiFlightCard {
            grid-template-columns:
              1fr 1fr;
          }

          .seatContainer {
            grid-template-columns: 1fr;
          }

          .resultsHeader {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }

          .ticketDetails {
            grid-template-columns:
              1fr 1fr;
          }

          .successCard,
          .bookingModal,
          .loginModal {
            padding: 25px;
          }

        }

      `}</style>

    </div>
  );
}

export default App;