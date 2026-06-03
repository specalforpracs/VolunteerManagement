const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// In-memory storage
let users = [];

let opportunities = [
  {
    id: 1,
    title: "Beach Cleanup Drive",
    interest: "Environment",
    city: "Mumbai"
  },
  {
    id: 2,
    title: "Teach Underprivileged Kids",
    interest: "Education",
    city: "Mumbai"
  },
  {
    id: 3,
    title: "Animal Shelter Support",
    interest: "Animal Welfare",
    city: "Pune"
  }
];

// Health Check
app.get("/", (req, res) => {
  res.send("VolunteerConnect Backend Running 🚀");
});

// Register Volunteer
app.post("/register", (req, res) => {

  const user = {
    id: users.length + 1,
    ...req.body
  };

  users.push(user);

  res.json({
    success: true,
    message: "Volunteer Registered Successfully",
    user
  });

});

// Create Opportunity
app.post("/create", (req, res) => {

  const opportunity = {
    id: opportunities.length + 1,
    ...req.body
  };

  opportunities.push(opportunity);

  res.json({
    success: true,
    message: "Opportunity Created Successfully",
    opportunity
  });

});

// Get All Opportunities
app.get("/opportunities", (req, res) => {
  res.json(opportunities);
});

// Get Users
app.get("/users", (req, res) => {
  res.json(users);
});

// Recommendation Engine
app.post("/recommend", (req, res) => {

  const { interest, city } = req.body;

  const matches = opportunities.map(op => {

    let score = 0;

    if (
      op.interest.toLowerCase() ===
      interest.toLowerCase()
    ) {
      score += 70;
    }

    if (
      op.city.toLowerCase() ===
      city.toLowerCase()
    ) {
      score += 30;
    }

    return {
      ...op,
      score
    };
  });

  matches.sort((a, b) => b.score - a.score);

  res.json(matches);

});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running on http://localhost:${PORT}`
  );
});