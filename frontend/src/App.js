import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import "./App.css";

function App() {

  const [books, setBooks] = useState([]);
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [summary, setSummary] = useState([]);
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState("");
  const [selectedBook, setSelectedBook] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginName, setLoginName] = useState("");
  const [loginPhone, setLoginPhone] = useState("");
  const [activePage, setActivePage] = useState("dashboard");
  const [isRegistering, setIsRegistering] = useState(false);
  const [bookSearch, setBookSearch] = useState("");
  const [overdueBooks, setOverdueBooks] = useState([]);

  useEffect(() => {
  fetchBooks();
  fetchMembers();
  fetchIssuedBooks();
  fetchSummary();
  fetchOverdueBooks();  
}, []);

  const fetchBooks = () => {
    axios.get("http://localhost:5000/books")
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  };

  const fetchIssuedBooks = () => {
    axios.get("http://localhost:5000/issuedBooks")
      .then(res => setIssuedBooks(res.data))
      .catch(err => console.error(err));
  };

  const fetchSummary = () => {
    axios.get("http://localhost:5000/bookSummary")
      .then(res => setSummary(res.data))
      .catch(err => console.error(err));
  };

  const fetchMembers = () => {
    axios.get("http://localhost:5000/members")
      .then(res => setMembers(res.data))
      .catch(err => console.error(err));
  };
  const fetchOverdueBooks = () => {
  axios
    .get("http://localhost:5000/overdueBooks")
    .then((res) => setOverdueBooks(res.data))
    .catch((err) => console.log(err));
};

  const issueBook = () => {
    if (!selectedMember || !selectedBook) {
      alert("Please select member and book");
      return;
    }

    axios.post("http://localhost:5000/issueBook", {
      member_id: selectedMember,
      book_id: selectedBook
    })
    .then(() => {
      alert("Book Issued Successfully!");
      fetchBooks();
      fetchIssuedBooks();
      fetchSummary();
      fetchOverdueBooks();
    })
    .catch(err => console.error(err));
  };

  const returnBook = (id) => {
    axios.put(`http://localhost:5000/returnBook/${id}`)
      .then(() => {
        alert("Book Returned Successfully!");
        fetchBooks();
        fetchIssuedBooks();
        fetchSummary();
        fetchOverdueBooks();
      })
      .catch(err => console.error(err));
  };
  const deleteMember = (id) => {
  if (!window.confirm("Are you sure you want to delete this member?")) return;

  axios.delete(`http://localhost:5000/deleteMember/${id}`)
    .then(() => {
      alert("Member Deleted Successfully!");
      fetchMembers();
    })
    .catch(err => console.error(err));
};

  const handleLogin = () => {
    axios.post("http://localhost:5000/login", {
      name: loginName,
      phone: loginPhone
    })
    .then(res => {
      if (res.data.success) {
        setIsLoggedIn(true);
        setLoginName(res.data.user.name);
      } else {
        alert("Invalid Name or Phone Number");
      }
    })
    .catch(err => console.error(err));
  };

  const handleRegister = () => {
    if (!loginName || !loginPhone) {
      alert("Please enter name and phone number");
      return;
    }

    axios.post("http://localhost:5000/register", {
      name: loginName,
      phone: loginPhone
    })
    .then(res => {
      if (res.data.success) {
        alert("Registered Successfully! Please login.");
        setIsRegistering(false);
        fetchMembers();
      } else {
        alert(res.data.message || "Registration Failed");
      }
    })
    .catch(err => console.error(err));
  };

  if (!isLoggedIn) {
    return (
      <div className="login-wrapper">
        <div className="login-card">
          <h2>
            {isRegistering ? "📝 Register New Member" : "🔐 Library Login"}
          </h2>

          <input
            type="text"
            placeholder="Enter Name"
            value={loginName}
            onChange={(e) => setLoginName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Phone Number"
            value={loginPhone}
            onChange={(e) => setLoginPhone(e.target.value)}
          />

          {!isRegistering ? (
            <>
              <button onClick={handleLogin}>Login</button>
              <p style={{ marginTop: "10px" }}>
                New user?{" "}
                <span
                  style={{ color: "#4a6cf7", cursor: "pointer" }}
                  onClick={() => setIsRegistering(true)}
                >
                  Register here
                </span>
              </p>
            </>
          ) : (
            <>
              <button onClick={handleRegister}>Register</button>
              <p style={{ marginTop: "10px" }}>
                Already registered?{" "}
                <span
                  style={{ color: "#4a6cf7", cursor: "pointer" }}
                  onClick={() => setIsRegistering(false)}
                >
                  Back to Login
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>📚 Library</h2>
        <a href="#" onClick={() => setActivePage("dashboard")}>Dashboard</a>
        <a href="#" onClick={() => setActivePage("books")}>Books</a>
        <a href="#" onClick={() => setActivePage("members")}>Members</a>
        <a href="#" onClick={() => setActivePage("issued")}>Issued</a>
        <a href="#" onClick={() => setActivePage("summary")}>Summary</a>
      </div>

      <div className="main-content">
        <div className="topbar">
          <h1>Student Dashboard</h1>
          <button
            className="logout-btn"
            onClick={() => setIsLoggedIn(false)}
          >
            Logout
          </button>
        </div>

        <p style={{ textAlign: "right" }}>
          Welcome, {loginName} 👋
        </p>

        {activePage === "dashboard" && (
          <>
            <div className="stats">
              <div className="stat-card">
                <h3>📚 Total Books</h3>
                <p>{books.length}</p>
              </div>

              <div className="stat-card">
                <h3>👥 Total Members</h3>
                <p>{members.length}</p>
              </div>

              <div className="stat-card">
                <h3>📖 Currently Issued</h3>
                <p>{issuedBooks.filter(item => !item.return_date).length}</p>
              </div>
           
            <div className="stat-card">
  <h3>⚠ Overdue Books</h3>
  <p>{overdueBooks.length}</p>
</div>
 </div>
            {/* ✅ GRAPH ADDED HERE */}
            <div className="section">
              <h2>📊 Books by Category</h2>
              <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                  <BarChart data={summary}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="total_books"
                      fill="#001f3f"
                      radius={[10, 10, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="section">
              <h2>📌 Issue a Book</h2>

              <select onChange={(e) => setSelectedMember(e.target.value)}>
                <option value="">Select Member</option>
                {members.map(member => (
                  <option key={member.member_id} value={member.member_id}>
                    {member.name}
                  </option>
                ))}
              </select>

              <select onChange={(e) => setSelectedBook(e.target.value)}>
                <option value="">Select Book</option>
                {books.map(book => (
                  <option key={book.book_id} value={book.book_id}>
                    {book.title}
                  </option>
                ))}
              </select>

              <button onClick={issueBook}>Issue Book</button>
            </div>
          </>
        )}

        {/* EVERYTHING BELOW REMAINS EXACTLY SAME */}
        {activePage === "books" && (
  <div className="section">
    <h2>📚 All Books</h2>
    <input
      type="text"
      placeholder="Search by book title..."
      value={bookSearch}
      onChange={(e) => setBookSearch(e.target.value)}
      style={{
        padding: "8px",
        marginBottom: "15px",
        width: "250px",
        borderRadius: "6px",
        border: "1px solid #ccc"
      }}
    />
    <ul>
      {books
        .filter(book =>
          book.title.toLowerCase().includes(bookSearch.toLowerCase())
        )
        .map(book => (
          <li key={book.book_id} className="book-item">
            <div className="book-info">
              <strong>{book.title}</strong>
              <span className="book-meta">
                Category: {book.category}
              </span>
            </div>
            <span className="book-meta">
              Available: {book.available_copies}
            </span>
          </li>
        ))}
    </ul>
  </div>
)}

{activePage === "members" && (
  <div className="section">
    <h2>👥 Members</h2>
    <ul>
      {members.map(member => (
        <li key={member.member_id} className="book-item">
  <div className="book-info">
    <strong>{member.name}</strong>
    <span className="book-meta">
      Phone: {member.phone}
    </span>
  </div>

  <button
    className="delete-btn"
    onClick={() => deleteMember(member.member_id)}
  >
    Delete
  </button>
</li>
      ))}
    </ul>
  </div>
)}

{activePage === "issued" && (
  <div className="section">
    <h2>📖 Issued Books</h2>
    <ul>
     {issuedBooks.map(item => {
  const overdueItem = overdueBooks.find(
  over => over.issue_id === item.issue_id
);

  return (
    <li key={item.issue_id} className="issued-item">
      <div className="issued-info">
        <strong>{item.book_title}</strong>
        <span>
          Borrowed by {item.member_name} on{" "}
          {new Date(item.issue_date).toLocaleDateString()}
        </span>
      </div>

      {!item.return_date && (
        <div className="issued-actions">
          <button
            className="return-btn"
            onClick={() => returnBook(item.issue_id)}
          >
            Return
          </button>

          {overdueItem && <span className="overdue-dot"></span>}
        </div>
      )}
    </li>
  );
})}
    </ul>
  </div>
)}

{activePage === "summary" && (
  <div className="section">
    <h2>📊 Book Summary</h2>
    <ul>
      {summary.map(item => (
        <li key={item.category} className="book-item">
          <div className="book-info">
            <strong>{item.category}</strong>
            <span className="book-meta">
              Total Books: {item.total_books}
            </span>
          </div>
          <span className="book-meta">
            Available: {item.available_books}
          </span>
        </li>
      ))}
    </ul>
  </div>
)}

      </div>
    </div>
  );
}

export default App;