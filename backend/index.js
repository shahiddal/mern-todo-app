import express from "express";
import { collectionName, connection } from "./dbconfig.js";
import cors from "cors";
import { ObjectId } from "mongodb";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const app = express();

app.use(express.json());
app.use(cors());

/* ================= Sign Up Task ================= */
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.send({ success: false, message: "All fields required" });
    }

    const db = await connection();
    const collection = db.collection("users");

    /*  Check existing user */
    const existingUser = await collection.findOne({ email });
    if (existingUser) {
      return res.send({ success: false, message: "User already exists" });
    }

    /*  Hash password */
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      name,
      email,
      password: hashedPassword,
    };

    const result = await collection.insertOne(newUser);

    /*  Generate token */
    const token = jwt.sign({ userId: result.insertedId, email }, "secretkey", {
      expiresIn: "5d",
    });

    res.send({
      success: true,
      message: "Signup successful",
      token,
      user: {
        name,
        email,
      },
    });
  } catch (err) {
    res.status(500).send({
      success: false,
      message: "Signup error",
    });
  }
});

/* ================= Login Task ================= */
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.send({ success: false, message: "All fields required" });
    }

    const db = await connection();
    const collection = db.collection("users");

    /*  Find user */
    const user = await collection.findOne({ email });

    if (!user) {
      return res.send({ success: false, message: "User not found" });
    }

    /*  Compare password */
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.send({ success: false, message: "Wrong password" });
    }

    /*  Generate token */
    const token = jwt.sign({ userId: user._id, email }, "secretkey", {
      expiresIn: "5d",
    });

    res.send({
      success: true,
      message: "Login successful",
      token,
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(500).send({
      success: false,
      message: "Login error",
    });
  }
});

/* ================= Add task ================= */
app.post("/add-task", verifyToken, async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(collectionName);

    const result = await collection.insertOne(req.body);

    if (result.insertedId) {
      res.send({ message: "Task added", success: true });
    } else {
      res.send({ message: "Failed to add", success: false });
    }
  } catch (err) {
    res.status(500).send({
      message: "Server error",
      success: false,
      error: err.message,
    });
  }
});

/* ================= Get task ================= */
app.get("/tasks", verifyToken, async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(collectionName);

    const result = await collection.find().toArray();

    res.send({
      message: "Tasks fetched",
      success: true,
      result,
    });
  } catch (err) {
    res.status(500).send({
      message: "Fetch failed",
      success: false,
    });
  }
});

/* ================= Delete task ================= */
app.delete("/delete/:id", verifyToken, async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(collectionName);
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      return res.send({ success: false, message: "Invalid ID" });
    }

    const result = await collection.deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount > 0) {
      res.send({ success: true, message: "Deleted" });
    } else {
      res.send({ success: false, message: "Not found" });
    }
  } catch (err) {
    res.status(500).send({
      success: false,
      message: "Delete error",
    });
  }
});

/* ================= Update task ================= */
app.put("/update/:id", verifyToken, async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(collectionName);
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      return res.send({ success: false, message: "Invalid ID" });
    }

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          title: req.body.title,
          description: req.body.description,
        },
      },
    );

    if (result.modifiedCount > 0) {
      res.send({ success: true, message: "Task Updated" });
    } else {
      res.send({ success: false, message: "No changes made" });
    }
  } catch (err) {
    res.status(500).send({ success: false, message: "Update error" });
  }
});

/* ================= Delete multiple task ================= */
app.delete("/delete-multiple", verifyToken, async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(collectionName);

    const ids = req.body.ids;

    if (!ids || ids.length === 0) {
      return res.send({ success: false, message: "No IDs provided" });
    }

    const objectIds = ids.map((id) => new ObjectId(id));

    const result = await collection.deleteMany({
      _id: { $in: objectIds },
    });

    if (result.deletedCount > 0) {
      res.send({ success: true, message: "Tasks deleted" });
    } else {
      res.send({ success: false, message: "No tasks found" });
    }
  } catch (err) {
    res.status(500).send({
      success: false,
      message: "Delete error",
    });
  }
});

/* ================= Token Verification ================= */
function verifyToken(req, res, next) {
  const token = req.cookies["token"];
  jwt.verify(token, "google", (err, decoded) => {
    if (err) {
      return res.send({
        msg: "invalid token",
        success: false,
      });
    }
    next();
  });
}

// Server running on port 3200
app.listen(3200, () => {
  console.log("Server running on port 3200");
});
