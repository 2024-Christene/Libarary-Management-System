const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// =========================
// Add Member
// =========================
app.post("/addMember", (req, res) => {
  const { name, email, phone } = req.body;

  db.query(
    "INSERT INTO Members (name, email, phone) VALUES (?, ?, ?)",
    [name, email, phone],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json("Member Added Successfully");
    }
  );
});

// =========================
// Add Book
// =========================
app.post("/addBook", (req, res) => {
  const { title, category, total } = req.body;

  db.query(
    "INSERT INTO Books (title, category, total_copies, available_copies) VALUES (?, ?, ?, ?)",
    [title, category, total, total],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json("Book Added Successfully");
    }
  );
});

// =========================
// View Books
// =========================
app.get("/books", (req, res) => {
  db.query("SELECT * FROM Books", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// =========================
// Get Members (FOR DROPDOWN)
// =========================
app.get("/members", (req, res) => {
  db.query("SELECT * FROM Members", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});
// =========================
// Delete Member
// =========================
app.delete("/deleteMember/:id", (req, res) => {
  const member_id = req.params.id;

  db.query(
    "DELETE FROM Members WHERE member_id = ?",
    [member_id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json("Member Deleted Successfully");
    }
  );
});

// =========================
// Issued Books View
// =========================
app.get("/issuedBooks", (req, res) => {
  db.query("SELECT * FROM IssuedBooks", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// =========================
// Book Summary View
// =========================
app.get("/bookSummary", (req, res) => {
  db.query("SELECT * FROM BookSummary", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// =========================
// Issue Book
// =========================
app.post("/issueBook", (req, res) => {
  const { member_id, book_id } = req.body;

  db.query(
    "INSERT INTO Issue (member_id, book_id, issue_date) VALUES (?, ?, CURDATE())",
    [member_id, book_id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json("Book Issued Successfully");
    }
  );
});

// =========================
// Return Book
// =========================
app.put("/returnBook/:id", (req, res) => {
  const issue_id = req.params.id;

  db.query(
    "UPDATE Issue SET return_date = CURDATE() WHERE issue_id = ?",
    [issue_id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json("Book Returned Successfully");
    }
  );
});
// =========================
// Login (Updated)
// =========================
app.post("/login", (req, res) => {
  const name = req.body.name.trim().toLowerCase();
  const phone = req.body.phone.trim();

  db.query(
    "SELECT * FROM Members WHERE LOWER(TRIM(name)) = ? AND TRIM(phone) = ?",
    [name, phone],
    (err, result) => {
      if (err) {
        console.log("DB Error:", err);
        return res.status(500).json(err);
      }

      console.log("Login attempt:", name, phone);
      console.log("Result:", result);

      if (result.length > 0) {
        res.json({ success: true, user: result[0] });
      } else {
        res.json({ success: false });
      }
    }
  );
});
// =========================
// Register (New Member)
// =========================
app.post("/register", (req, res) => {
  const { name, phone } = req.body;

  if (!name || !phone) {
    return res.json({ success: false, message: "Missing fields" });
  }

  // Check if member already exists
  db.query(
    "SELECT * FROM Members WHERE phone = ?",
    [phone],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        return res.json({ success: false, message: "User already exists" });
      }

      // Insert new member (email optional → NULL)
      db.query(
        "INSERT INTO Members (name, email, phone) VALUES (?, NULL, ?)",
        [name, phone],
        (err2, result2) => {
          if (err2) return res.status(500).json(err2);

          res.json({ success: true });
        }
      );
    }
  );
});
// =========================
// Overdue Books
// =========================
app.get("/overdueBooks", (req, res) => {
  db.query("SELECT * FROM OverdueBooks", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});