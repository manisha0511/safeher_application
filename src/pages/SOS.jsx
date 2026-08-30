import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import CameraRecorder from "../components/CameraRecorder";
import { useEffect, useState } from "react";

import { startAIDetection } from "../utils/aiDetection";
import { requestNotificationPermission, showNotification } from "../utils/Notification";

function SOS() {

  const [location, setLocation] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [sosActive, setSosActive] = useState(false);
  const [loading, setLoading] = useState(false);

  // 📍 GET LOCATION
  useEffect(() => {
    requestNotificationPermission();

    navigator.geolocation.getCurrentPosition((pos) => {
      setLocation({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
    });

    const email = localStorage.getItem("email");

    fetch(`http://localhost:8080/contacts/${email}`)
      .then(res => res.json())
      .then(data => setContacts(data));

  }, []);

  // 🤖 AI DETECTION SAFE WRAP
  useEffect(() => {
    startAIDetection(() => {
      if (!sosActive) {
        activateSOS();
      }
    });
  }, [sosActive, location]);

  // 🚨 SOS ACTIVATION (FIXED CORE ENGINE)
  const activateSOS = async () => {

    if (sosActive || loading) return;

    setLoading(true);

    try {
      const email = localStorage.getItem("email");

      if (!location) {
        alert("Location not found");
        setLoading(false);
        return;
      }

      setSosActive(true);

      await fetch("http://localhost:8080/sos/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: email,
          latitude: location.latitude,
          longitude: location.longitude,
        }),
      });

      showNotification("🚨 SOS Activated", "Emergency alert sent!");

      const mapsLink =
        `https://www.google.com/maps?q=${location.latitude},${location.longitude}`;

      if (contacts.length > 0) {
        const phone = contacts[0].phone.replace(/\s+/g, "");

        const message =
          `🚨 EMERGENCY 🚨\nNeed help!\n📍 ${mapsLink}`;

        window.open(
          `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
          "_blank"
        );
      }

      alert("SOS Activated 🚨");

    } catch (err) {
      console.log(err);
      alert("SOS Failed");
    }

    setLoading(false);
  };

  // 🛑 STOP SOS
  const stopSOS = () => {
    setSosActive(false);
    showNotification("✅ SOS Stopped", "Emergency mode off");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0000] via-[#3b0000] to-black px-3 py-4 flex flex-col items-center">

      <Navbar />
      <CameraRecorder sosActive={sosActive} />

      <div className="w-full max-w-3xl">

        {/* HEADER */}
        <div className="flex justify-between mt-3">
          <Link to="/home">
            <button className="text-white text-xl">←</button>
          </Link>

          <h1 className="text-white font-bold text-lg">
            Emergency SOS
          </h1>

          <div />
        </div>

        {/* SOS BUTTON */}
        <div className="mt-12 flex justify-center">

          <div
            onClick={activateSOS}
            className={`w-56 h-56 rounded-full flex items-center justify-center cursor-pointer transition-all duration-500
            ${sosActive
              ? "bg-red-500 shadow-[0_0_60px_red]"
              : "bg-gray-700"
            }`}
          >
            <h1 className="text-white text-5xl font-bold">SOS</h1>
          </div>

        </div>

        {/* STATUS CARD */}
        <div className="mt-10 bg-[#200000]/80 p-5 rounded-2xl border border-red-500/30">

          <h2 className="text-white font-bold mb-4">Alert Status</h2>

          <div className="flex justify-between text-gray-300">
            <span>📹 Video</span>
            <span className="text-green-400">
              {sosActive ? "Active" : "Inactive"}
            </span>
          </div>

          <div className="flex justify-between text-gray-300">
            <span>🎤 Audio</span>
            <span className="text-green-400">
              {sosActive ? "Active" : "Inactive"}
            </span>
          </div>

          <div className="flex justify-between text-gray-300">
            <span>📍 Location</span>
            <span className="text-green-400">
              {location ? "Shared" : "Off"}
            </span>
          </div>

          <div className="flex justify-between text-gray-300">
            <span>👨‍👩‍👧 Contacts</span>
            <span className="text-green-400">
              {contacts.length} Alerted
            </span>
          </div>

        </div>

        {/* ACTIONS */}
        <div className="flex gap-3 mt-8">

          <a href="tel:100" className="flex-1">
            <button className="w-full bg-white text-black py-3 rounded-xl">
              Call Police
            </button>
          </a>

          <button
            onClick={stopSOS}
            className="flex-1 bg-red-600 text-white py-3 rounded-xl"
          >
            Stop SOS
          </button>

        </div>

      </div>
    </div>
  );
}

export default SOS;