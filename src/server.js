const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// 🚑 Ambulance data
let ambulances = [
  { id: "AMB-1", coords: [16.7120, 81.5350] },
  { id: "AMB-2", coords: [16.7180, 81.5450] },
  { id: "AMB-3", coords: [16.7050, 81.5280] },
];

// 🧠 Find nearest ambulance
function findNearest(accident) {
  return ambulances.reduce((prev, curr) => {
    const prevDist = Math.hypot(
      prev.coords[0] - accident[0],
      prev.coords[1] - accident[1]
    );

    const currDist = Math.hypot(
      curr.coords[0] - accident[0],
      curr.coords[1] - accident[1]
    );

    return currDist < prevDist ? curr : prev;
  });
}

// 🚨 Dispatch API
app.post("/dispatch", (req, res) => {
  const { accident } = req.body;

  const assigned = findNearest(accident);

  io.emit("dispatch", {
    ambulance: assigned,
    accident,
  });

  res.json({
    success: true,
    assigned,
  });
});

// 📡 Live ambulance tracking
io.on("connection", (socket) => {
  console.log("Client connected");

  socket.on("ambulance-update", (data) => {
    const amb = ambulances.find((a) => a.id === data.id);

    if (amb) {
      amb.coords = data.coords;
    }

    io.emit("ambulance-live", ambulances);
  });
});

server.listen(5000, () => {
  console.log("🚑 Server running on http://localhost:5000");
});