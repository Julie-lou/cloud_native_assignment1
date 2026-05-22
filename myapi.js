const express = require("express");

const app = express();
const PORT = 5001;

app.use(express.json());

let users = [
  {
    id: 1,
    username: "user1",
    email: "user@example.com",
    password: "123456",
    profile: {
      fullName: "user1",
      phone: "012345678",
      address: "Phnom Penh",
    },
  },
];

app.get("/", (req, res) => {
  res.send("NodeJS Express Server is running...");
});

// 1. Registration Service - POST
app.post("/register", (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "Username, email, and password are required",
    });
  }

  const existingUser = users.find(
    (user) => user.username === username || user.email === email
  );

  if (existingUser) {
    return res.status(409).json({
      message: "User already exists",
    });
  }

  const newUser = {
    id: users.length + 1,
    username,
    email,
    password,
    profile: {
      fullName: "",
      phone: "",
      address: "",
    },
  };

  users.push(newUser);

  res.status(201).json({
    message: "Registration successful",
    user: newUser,
  });
});

// 2. Login Service - POST
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (user) => user.email === email && user.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  res.status(200).json({
    message: "Login successful",
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
    },
  });
});

// 3. Search Service - GET
app.get("/users/search", (req, res) => {
  const { username } = req.query;

  if (!username) {
    return res.status(400).json({
      message: "Please provide a username to search",
    });
  }

  const result = users.filter((user) =>
    user.username.toLowerCase().includes(username.toLowerCase())
  );

  res.status(200).json({
    message: "Search completed",
    result,
  });
});

// 4. Profile Update Service - PUT
app.put("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const { fullName, phone, address } = req.body;

  const user = users.find((user) => user.id === userId);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  user.profile = {
    fullName: fullName || user.profile.fullName,
    phone: phone || user.profile.phone,
    address: address || user.profile.address,
  };

  res.status(200).json({
    message: "Profile updated successfully",
    user,
  });
});

// 5. Delete User Service - DELETE
app.delete("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);

  const userIndex = users.findIndex((user) => user.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const deletedUser = users.splice(userIndex, 1);

  res.status(200).json({
    message: "User deleted successfully",
    deletedUser,
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Express server running on port ${PORT}`);
});
