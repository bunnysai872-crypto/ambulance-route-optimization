import { useState } from "react";
import { Polyline } from "react-leaflet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
  function App() {
  const [accidents, setAccidents] = useState([]);
const route = [
  [16.7107, 81.5320], // Accident
  [16.7150, 81.5360],
  [16.7180, 81.5380],
  [16.7200, 81.5400], // Hospital
];
const hospitals = [
  {
    name: "Apollo Hospital",
    lat: 16.7200,
    lng: 81.5400,
  },
  {
    name: "Care Hospital",
    lat: 16.7050,
    lng: 81.5250,
  },
  {
    name: "Government Hospital",
    lat: 16.7150,
    lng: 81.5500,
  },
];
const accident = {
  lat: 16.7107,
  lng: 81.5320,
};

const nearestHospital = hospitals.reduce((prev, curr) => {
  const prevDist =
    Math.sqrt(
      Math.pow(prev.lat - accident.lat, 2) +
      Math.pow(prev.lng - accident.lng, 2)
    );

  const currDist =
    Math.sqrt(
      Math.pow(curr.lat - accident.lat, 2) +
      Math.pow(curr.lng - accident.lng, 2)
    );

  return currDist < prevDist ? curr : prev;
});
  return (
    <div style={{ display: "flex", height: "100vh", background: "#0a0f1f", color: "white" }}>
      
      {/* Sidebar */}
      <div style={{
        width: "220px",
        background: "#111827",
        padding: "20px"
      }}>
        <h2>🚑 MED OPS</h2>

        <div style={{ marginTop: "30px" }}>
          <p>🏠 Dashboard</p>
          <p>🚨 Emergencies</p>
          <p>🏥 Hospitals</p>
          <p>🚑 Ambulances</p>
          <p>📊 Analytics</p>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "20px" }}>

        <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }}
>
  <h1>COMMAND CENTER</h1>
  <h2>{new Date().toLocaleTimeString()}</h2>
</div>
        <div
  style={{
    background:"#111827",
    padding:"20px",
    borderRadius:"10px",
    marginTop:"20px"
  }}
>
  <h2>🚑 Ambulance Status</h2>

  <p>Vehicle: AMB-001</p>
  <p>Status: Active</p>
  <p>Driver: Ramesh</p>
  <p>Speed: 60 km/h</p>
</div>
        <div style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px"
        }}>
          <div style={{ background:"#111827",padding:"20px",borderRadius:"10px" }}>
            <h3>Hospitals</h3>
            <h1>25</h1>
          </div>

          <div style={{ background:"#111827",padding:"20px",borderRadius:"10px" }}>
            <h3>Ambulances</h3>
            <h1>8</h1>
          </div>

          <div style={{ background:"#111827",padding:"20px",borderRadius:"10px" }}>
            <h3>Emergencies</h3>
            <h1>12</h1>
          </div>
          <div style={{
  background:"#111827",
  padding:"20px",
  borderRadius:"10px"
}}>
  <h3>Response Time</h3>
  <h1>5 min</h1>
</div>
        </div>

        <div style={{
          marginTop:"20px",
          borderRadius:"10px",
          overflow:"hidden"
        }}>
          <MapContainer
            center={[16.7107, 81.5320]}
            zoom={13}
            style={{ height:"550px", width:"100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[16.7107,81.5320]}>
  <Popup>🚨 Accident Location</Popup>
</Marker>

<Marker position={[16.7200,81.5400]}>
  <Popup>🏥 Apollo Hospital</Popup>
</Marker>

<Marker position={[16.7050,81.5250]}>
  <Popup>🏥 Government Hospital</Popup>
</Marker>

<Marker position={[16.7150,81.5500]}>
  <Popup>🏥 Care Hospital</Popup>
</Marker>
<Marker position={[16.7120,81.5350]}>
  <Popup>🚑 Ambulance 1</Popup>
</Marker>

<Marker position={[16.7180,81.5450]}>
  <Popup>🚑 Ambulance 2</Popup>
</Marker>

{accidents.map((acc) => (
  <Marker key={acc.id} position={[acc.lat, acc.lng]}>
    <Popup>🚨 New Accident Reported</Popup>
  </Marker>
))}        <Polyline positions={route} />
          </MapContainer>
       <div
  style={{
    background:"#111827",
    padding:"20px",
    borderRadius:"10px",
    marginTop:"20px"
  }}
>
  <div
  style={{
    background:"#111827",
    padding:"20px",
    borderRadius:"10px",
    marginTop:"20px"
  }}
>
  <h2>🏥 Available Hospitals</h2>

  {hospitals.map((hospital, index) => (
    <p key={index}>{hospital.name}</p>
  ))}
</div>
</div> 
<div
  style={{
    marginTop: "20px",
    textAlign: "center"
  }}
>
  <div
  style={{
    marginTop: "20px",
    textAlign: "center"
  }}
>
 <button
  onClick={() => {
    const newAccident = {
      id: Date.now(),
      lat: 16.7107,
      lng: 81.5320,
    };

    setAccidents([...accidents, newAccident]);

    alert("🚨 New Accident Added to Map!");
  }}
  style={{
    background: "#2563eb",
    color: "white",
    padding: "15px 40px",
    fontSize: "18px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    marginRight: "10px",
  }}
>
  📍 Report Accident
</button> 
</div>
  <button
  onClick={() => {
    alert(
      "🚨 Emergency Alert Sent!\nNearest Hospital: Apollo Hospital\nETA: 5 Minutes"
    );
  }}
  style={{
    background: "red",
    color: "white",
    padding: "15px 40px",
    fontSize: "20px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  }}
>
  🚨 SOS EMERGENCY
</button>
</div>
        </div>

      </div>

    </div>
  );
}

export default App;