import { useEffect, useState } from "react";
import {
  Lock,
  Users,
  Megaphone,
  ShieldCheck,
  UserRound,
  Crown,
  Pencil,
  Trash2,
  Power,
  UserPlus,
  GraduationCap,
  LogOut,
} from "lucide-react";
import schoolLogo from "./assets/school-logo.png";

function App() {
  const defaultCandidates = [
    {
      id: 1,
      name: "Arjun Mehta",
      grade: "Grade 11",
      house: "Science House",
      slogan: "Committed to building a more inclusive and innovative school.",
      photo: "",
    },
    {
      id: 2,
      name: "Diya Sharma",
      grade: "Grade 11",
      house: "Emerald House",
      slogan: "Let's create a community where every voice is heard and valued.",
      photo: "",
    },
    {
      id: 3,
      name: "Rohan Iyer",
      grade: "Grade 11",
      house: "Sapphire House",
      slogan: "Leadership is service. Together, we can achieve more.",
      photo: "",
    },
  ];

  const defaultStudents = [
    {
      id: 1,
      name: "Demo Student One",
      admissionNo: "YB001",
      grade: "Grade 11",
      password: "student123",
      hasVoted: false,
      votedCandidateId: null,
    },
    {
      id: 2,
      name: "Demo Student Two",
      admissionNo: "YB002",
      grade: "Grade 10",
      password: "student123",
      hasVoted: false,
      votedCandidateId: null,
    },
  ];

  const emptyCandidate = {
    name: "",
    grade: "",
    house: "",
    slogan: "",
    photo: "",
  };

  const emptyStudent = {
    name: "",
    admissionNo: "",
    grade: "",
    password: "",
  };

  const [currentUser, setCurrentUser] = useState(null);
  const [loginRole, setLoginRole] = useState("student");
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [candidates, setCandidates] = useState(defaultCandidates);
  const [students, setStudents] = useState(defaultStudents);
  const [votes, setVotes] = useState({});
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isVotingActive, setIsVotingActive] = useState(true);

  const [candidateForm, setCandidateForm] = useState(emptyCandidate);
  const [editingCandidateId, setEditingCandidateId] = useState(null);
  const [studentForm, setStudentForm] = useState(emptyStudent);
  const [adminTab, setAdminTab] = useState("candidates");

  useEffect(() => {
    const savedCandidates = localStorage.getItem("ybps_candidates");
    const savedStudents = localStorage.getItem("ybps_students");
    const savedVotes = localStorage.getItem("ybps_votes");
    const savedVotingStatus = localStorage.getItem("ybps_voting_status");

    if (savedCandidates) {
      setCandidates(JSON.parse(savedCandidates));
    } else {
      localStorage.setItem("ybps_candidates", JSON.stringify(defaultCandidates));
    }

    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    } else {
      localStorage.setItem("ybps_students", JSON.stringify(defaultStudents));
    }

    if (savedVotes) {
      setVotes(JSON.parse(savedVotes));
    } else {
      const initialVotes = {};
      defaultCandidates.forEach((candidate) => {
        initialVotes[candidate.id] = 0;
      });

      setVotes(initialVotes);
      localStorage.setItem("ybps_votes", JSON.stringify(initialVotes));
    }

    if (savedVotingStatus === "closed") {
      setIsVotingActive(false);
    }
  }, []);

  const isAdmin = currentUser?.role === "admin";
  const isStudent = currentUser?.role === "student";

  const loggedInStudent = isStudent
    ? students.find((student) => student.admissionNo === currentUser.admissionNo)
    : null;

  const saveCandidates = (updatedCandidates) => {
    setCandidates(updatedCandidates);
    localStorage.setItem("ybps_candidates", JSON.stringify(updatedCandidates));
  };

  const saveStudents = (updatedStudents) => {
    setStudents(updatedStudents);
    localStorage.setItem("ybps_students", JSON.stringify(updatedStudents));
  };

  const saveVotes = (updatedVotes) => {
    setVotes(updatedVotes);
    localStorage.setItem("ybps_votes", JSON.stringify(updatedVotes));
  };

  const handleLogin = (event) => {
    event.preventDefault();

    const username = loginData.username.trim();
    const password = loginData.password.trim();

    if (loginRole === "admin") {
      if (username === "srinith" && password === "admin123") {
        setCurrentUser({
          role: "admin",
          name: "Srinith S",
        });

        setLoginData({
          username: "",
          password: "",
        });
      } else {
        alert("Invalid admin username or password.");
      }

      return;
    }

    const student = students.find(
      (item) =>
        item.admissionNo.toLowerCase() === username.toLowerCase() &&
        item.password === password
    );

    if (!student) {
      alert(
        "Invalid admission number or password. Ask admin to add your student account."
      );
      return;
    }

    setCurrentUser({
      role: "student",
      name: student.name,
      admissionNo: student.admissionNo,
    });

    setSelectedCandidate(null);
    setLoginData({
      username: "",
      password: "",
    });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedCandidate(null);
    setCandidateForm(emptyCandidate);
    setStudentForm(emptyStudent);
    setEditingCandidateId(null);
  };

  const handleCandidatePhotoUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setCandidateForm((previousForm) => ({
        ...previousForm,
        photo: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleVote = () => {
    if (!isStudent) {
      alert("Only students can vote.");
      return;
    }

    if (!isVotingActive) {
      alert("Voting is currently closed by admin.");
      return;
    }

    if (!selectedCandidate) {
      alert("Please select a candidate before voting.");
      return;
    }

    const student = students.find(
      (item) => item.admissionNo === currentUser.admissionNo
    );

    if (!student) {
      alert("Student account not found.");
      return;
    }

    if (student.hasVoted) {
      alert("You have already voted.");
      return;
    }

    const updatedVotes = {
      ...votes,
      [selectedCandidate]: (votes[selectedCandidate] || 0) + 1,
    };

    const updatedStudents = students.map((item) =>
      item.admissionNo === currentUser.admissionNo
        ? {
            ...item,
            hasVoted: true,
            votedCandidateId: selectedCandidate,
          }
        : item
    );

    saveVotes(updatedVotes);
    saveStudents(updatedStudents);
    setSelectedCandidate(null);

    alert("Your vote has been submitted successfully.");
  };

  const handleCandidateSubmit = (event) => {
    event.preventDefault();

    if (!isAdmin) {
      alert("Only admin can manage candidates.");
      return;
    }

    if (
      !candidateForm.name.trim() ||
      !candidateForm.grade.trim() ||
      !candidateForm.house.trim() ||
      !candidateForm.slogan.trim()
    ) {
      alert("Please fill all candidate details.");
      return;
    }

    if (editingCandidateId) {
      const updatedCandidates = candidates.map((candidate) =>
        candidate.id === editingCandidateId
          ? {
              ...candidate,
              name: candidateForm.name.trim(),
              grade: candidateForm.grade.trim(),
              house: candidateForm.house.trim(),
              slogan: candidateForm.slogan.trim(),
              photo: candidateForm.photo,
            }
          : candidate
      );

      saveCandidates(updatedCandidates);
      setEditingCandidateId(null);
      setCandidateForm(emptyCandidate);

      alert("Candidate updated successfully.");
      return;
    }

    const newCandidate = {
      id: Date.now(),
      name: candidateForm.name.trim(),
      grade: candidateForm.grade.trim(),
      house: candidateForm.house.trim(),
      slogan: candidateForm.slogan.trim(),
      photo: candidateForm.photo,
    };

    const updatedCandidates = [...candidates, newCandidate];

    const updatedVotes = {
      ...votes,
      [newCandidate.id]: 0,
    };

    saveCandidates(updatedCandidates);
    saveVotes(updatedVotes);
    setCandidateForm(emptyCandidate);

    alert("Candidate added successfully.");
  };

  const handleEditCandidate = (candidate) => {
    setEditingCandidateId(candidate.id);

    setCandidateForm({
      name: candidate.name,
      grade: candidate.grade,
      house: candidate.house,
      slogan: candidate.slogan,
      photo: candidate.photo || "",
    });

    setAdminTab("candidates");
    window.location.href = "#admin";
  };

  const handleDeleteCandidate = (candidateId) => {
    if (!isAdmin) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this candidate?"
    );

    if (!confirmDelete) return;

    const updatedVotes = { ...votes };
    delete updatedVotes[candidateId];

    const updatedCandidates = candidates.filter(
      (candidate) => candidate.id !== candidateId
    );

    saveCandidates(updatedCandidates);
    saveVotes(updatedVotes);

    if (selectedCandidate === candidateId) {
      setSelectedCandidate(null);
    }
  };

  const handleStudentSubmit = (event) => {
    event.preventDefault();

    if (!isAdmin) {
      alert("Only admin can add students.");
      return;
    }

    if (
      !studentForm.name.trim() ||
      !studentForm.admissionNo.trim() ||
      !studentForm.grade.trim() ||
      !studentForm.password.trim()
    ) {
      alert("Please fill all student details.");
      return;
    }

    const admissionNo = studentForm.admissionNo.trim().toUpperCase();

    const alreadyExists = students.some(
      (student) => student.admissionNo.toUpperCase() === admissionNo
    );

    if (alreadyExists) {
      alert("A student with this admission number already exists.");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: studentForm.name.trim(),
      admissionNo,
      grade: studentForm.grade.trim(),
      password: studentForm.password.trim(),
      hasVoted: false,
      votedCandidateId: null,
    };

    const updatedStudents = [...students, newStudent];

    saveStudents(updatedStudents);
    setStudentForm(emptyStudent);

    alert("Student added successfully.");
  };

  const handleDeleteStudent = (studentId) => {
    if (!isAdmin) return;

    const student = students.find((item) => item.id === studentId);

    if (!student) return;

    const confirmDelete = window.confirm(`Delete student ${student.name}?`);

    if (!confirmDelete) return;

    const updatedVotes = { ...votes };

    if (student.hasVoted && student.votedCandidateId) {
      updatedVotes[student.votedCandidateId] = Math.max(
        (updatedVotes[student.votedCandidateId] || 0) - 1,
        0
      );
    }

    const updatedStudents = students.filter((item) => item.id !== studentId);

    saveStudents(updatedStudents);
    saveVotes(updatedVotes);
  };

  const toggleVotingStatus = () => {
    const newStatus = !isVotingActive;

    setIsVotingActive(newStatus);
    localStorage.setItem("ybps_voting_status", newStatus ? "active" : "closed");
  };

  const resetVotes = () => {
    const confirmReset = window.confirm(
      "Reset all votes and allow students to vote again?"
    );

    if (!confirmReset) return;

    const resetVoteData = {};

    candidates.forEach((candidate) => {
      resetVoteData[candidate.id] = 0;
    });

    const updatedStudents = students.map((student) => ({
      ...student,
      hasVoted: false,
      votedCandidateId: null,
    }));

    saveVotes(resetVoteData);
    saveStudents(updatedStudents);
    setSelectedCandidate(null);
  };

  const restoreDefaults = () => {
    const confirmRestore = window.confirm(
      "Restore default candidates, students, and reset all votes?"
    );

    if (!confirmRestore) return;

    const defaultVotes = {};

    defaultCandidates.forEach((candidate) => {
      defaultVotes[candidate.id] = 0;
    });

    saveCandidates(defaultCandidates);
    saveStudents(defaultStudents);
    saveVotes(defaultVotes);
    setSelectedCandidate(null);
    setCandidateForm(emptyCandidate);
    setStudentForm(emptyStudent);
    setEditingCandidateId(null);
  };

  const totalVotes = Object.values(votes).reduce((sum, value) => sum + value, 0);

  const selectedName = candidates.find(
    (candidate) => candidate.id === selectedCandidate
  )?.name;

  if (!currentUser) {
    return (
      <div className="login-page">
        <div className="login-red-arc"></div>
        <div className="login-gray-blob"></div>

        <div className="login-card glass">
          <div className="login-logo">
            <img src={schoolLogo} alt="Yuva Bharathi Public School" />
          </div>

          <h1>School Voting Portal</h1>

          <p className="login-subtitle">
            Students login using admission number. Admin creates student
            accounts and passwords.
          </p>

          <div className="role-switch">
            <button
              type="button"
              className={loginRole === "student" ? "active" : ""}
              onClick={() => setLoginRole("student")}
            >
              Student
            </button>

            <button
              type="button"
              className={loginRole === "admin" ? "active" : ""}
              onClick={() => setLoginRole("admin")}
            >
              Admin
            </button>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <input
              type="text"
              placeholder={
                loginRole === "student" ? "Admission number" : "Admin username"
              }
              value={loginData.username}
              onChange={(event) =>
                setLoginData({
                  ...loginData,
                  username: event.target.value,
                })
              }
            />

            <input
              type="password"
              placeholder={
                loginRole === "student"
                  ? "Password set by admin"
                  : "Admin password"
              }
              value={loginData.password}
              onChange={(event) =>
                setLoginData({
                  ...loginData,
                  password: event.target.value,
                })
              }
            />

            <button type="submit">
              Login as {loginRole === "student" ? "Student" : "Admin"}
            </button>
          </form>

          {loginRole === "student" && (
            <div className="demo-credentials">
              <p>
                <strong>Demo Admission No:</strong> YB001
              </p>
              <p>
                <strong>Password:</strong> student123
              </p>
              <p className="small-demo-text">
                New students can be added only by admin.
              </p>
            </div>
          )}

          <p className="made-login">Made by Srinith S</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="red-arc"></div>
      <div className="gray-blob"></div>
      <div className="dot-grid"></div>

      <header className="topbar glass">
        <a className="logo-wrap" href="#home">
          <img src={schoolLogo} alt="Yuva Bharathi Public School" />
        </a>

        <nav className="menu">
          <a href="#home">Home</a>
          <a href="#candidates">Candidates</a>
          {isAdmin && <a href="#admin">Admin</a>}
          <a href="#about">About</a>
        </nav>

        <div className="user-pill">
          <div>
            <span>{isAdmin ? "Admin" : "Student"}</span>
            <p>{isAdmin ? currentUser.name : currentUser.admissionNo}</p>
          </div>

          <button onClick={handleLogout}>
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      <main id="home" className={isAdmin ? "hero" : "hero student-hero"}>
        <section className="hero-left">
          <div className="voice-pill glass">
            <Megaphone size={22} />
            <span>Your Voice. Your School. Your Future.</span>
          </div>

          <h1>
            School <span>Voting Portal</span>
          </h1>

          <p className="subtitle">
            Students can vote only after login. Admin can add students, set
            passwords, manage candidates, and view election results.
          </p>

          <div className="status-row">
            <div className={isVotingActive ? "status active" : "status closed"}>
              {isVotingActive ? "Voting is Active" : "Voting is Closed"}
            </div>

            <div className="status total">{candidates.length} Candidates</div>
            <div className="status total">{students.length} Students</div>
          </div>

          <div className="mini-cards">
            <div className="mini-card glass">
              <div className="mini-icon">
                <ShieldCheck size={25} />
              </div>

              <div>
                <h4>Login Required</h4>
                <p>Students vote using admission number</p>
              </div>
            </div>

            <div className="mini-card glass">
              <div className="mini-icon">
                <Users size={25} />
              </div>

              <div>
                <h4>Admin Control</h4>
                <p>Admin adds students and manages results</p>
              </div>
            </div>
          </div>
        </section>

        {isAdmin && (
          <section id="admin" className="admin-access glass">
            <div className="admin-panel">
              <div className="panel-top">
                <div>
                  <h2>Admin Panel</h2>
                  <p>Made by Srinith S</p>
                </div>

                <button onClick={handleLogout}>Logout</button>
              </div>

              <button
                className={
                  isVotingActive ? "voting-toggle active" : "voting-toggle closed"
                }
                onClick={toggleVotingStatus}
              >
                <Power size={18} />
                {isVotingActive ? "Close Voting" : "Start Voting"}
              </button>

              <div className="admin-tabs">
                <button
                  className={adminTab === "candidates" ? "active" : ""}
                  onClick={() => setAdminTab("candidates")}
                >
                  Candidates
                </button>

                <button
                  className={adminTab === "students" ? "active" : ""}
                  onClick={() => setAdminTab("students")}
                >
                  Students
                </button>

                <button
                  className={adminTab === "results" ? "active" : ""}
                  onClick={() => setAdminTab("results")}
                >
                  Results
                </button>
              </div>

              {adminTab === "candidates" && (
                <form className="candidate-form" onSubmit={handleCandidateSubmit}>
                  <input
                    type="text"
                    placeholder="Candidate name"
                    value={candidateForm.name}
                    onChange={(event) =>
                      setCandidateForm({
                        ...candidateForm,
                        name: event.target.value,
                      })
                    }
                  />

                  <input
                    type="text"
                    placeholder="Grade"
                    value={candidateForm.grade}
                    onChange={(event) =>
                      setCandidateForm({
                        ...candidateForm,
                        grade: event.target.value,
                      })
                    }
                  />

                  <input
                    type="text"
                    placeholder="House"
                    value={candidateForm.house}
                    onChange={(event) =>
                      setCandidateForm({
                        ...candidateForm,
                        house: event.target.value,
                      })
                    }
                  />

                  <textarea
                    placeholder="Candidate slogan"
                    value={candidateForm.slogan}
                    onChange={(event) =>
                      setCandidateForm({
                        ...candidateForm,
                        slogan: event.target.value,
                      })
                    }
                  ></textarea>

                  <div className="photo-upload-box">
                    <label>Candidate Photo</label>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCandidatePhotoUpload}
                    />

                    {candidateForm.photo && (
                      <div className="photo-preview">
                        <img
                          src={candidateForm.photo}
                          alt="Candidate preview"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setCandidateForm({
                              ...candidateForm,
                              photo: "",
                            })
                          }
                        >
                          Remove Photo
                        </button>
                      </div>
                    )}
                  </div>

                  <button type="submit">
                    {editingCandidateId ? "Update Candidate" : "Add Candidate"}
                  </button>

                  {editingCandidateId && (
                    <button
                      type="button"
                      className="cancel-edit"
                      onClick={() => {
                        setEditingCandidateId(null);
                        setCandidateForm(emptyCandidate);
                      }}
                    >
                      Cancel Edit
                    </button>
                  )}
                </form>
              )}

              {adminTab === "students" && (
                <div className="student-admin-box">
                  <form className="student-form" onSubmit={handleStudentSubmit}>
                    <input
                      type="text"
                      placeholder="Student name"
                      value={studentForm.name}
                      onChange={(event) =>
                        setStudentForm({
                          ...studentForm,
                          name: event.target.value,
                        })
                      }
                    />

                    <input
                      type="text"
                      placeholder="Admission number"
                      value={studentForm.admissionNo}
                      onChange={(event) =>
                        setStudentForm({
                          ...studentForm,
                          admissionNo: event.target.value,
                        })
                      }
                    />

                    <input
                      type="text"
                      placeholder="Grade"
                      value={studentForm.grade}
                      onChange={(event) =>
                        setStudentForm({
                          ...studentForm,
                          grade: event.target.value,
                        })
                      }
                    />

                    <input
                      type="text"
                      placeholder="Password for student"
                      value={studentForm.password}
                      onChange={(event) =>
                        setStudentForm({
                          ...studentForm,
                          password: event.target.value,
                        })
                      }
                    />

                    <button type="submit">
                      <UserPlus size={17} />
                      Add Student
                    </button>
                  </form>

                  <div className="student-list">
                    <h3>Registered Students</h3>

                    {students.map((student) => (
                      <div className="student-row" key={student.id}>
                        <div>
                          <strong>{student.name}</strong>
                          <p>
                            {student.admissionNo} • {student.grade} •{" "}
                            {student.hasVoted ? "Voted" : "Not Voted"}
                          </p>
                        </div>

                        <button onClick={() => handleDeleteStudent(student.id)}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {adminTab === "results" && (
                <div className="results-panel">
                  <div className="results-top">
                    <h3>Election Results</h3>
                    <span>{totalVotes} total votes</span>
                  </div>

                  {candidates.map((candidate) => (
                    <div className="result-row" key={candidate.id}>
                      <span>{candidate.name}</span>
                      <strong>{votes[candidate.id] || 0}</strong>
                    </div>
                  ))}

                  <div className="admin-actions">
                    <button onClick={resetVotes}>Reset Votes</button>
                    <button onClick={restoreDefaults}>Defaults</button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <section id="candidates" className="candidate-stage glass">
        <div className="section-crown">
          <span></span>
          <Crown size={24} />
          <span></span>
        </div>

        <h2>Student Council President Candidates</h2>
        <p>Choose your leader. Choose the future.</p>

        <div className="quick-stats">
          <div className="stat-card glass">
            <h3>{candidates.length}</h3>
            <p>Candidates</p>
          </div>

          <div className="stat-card glass">
            <h3>{loggedInStudent?.hasVoted ? "Done" : "Open"}</h3>
            <p>Your Vote</p>
          </div>

          <div className="stat-card glass">
            <h3>{isAdmin ? "Admin" : "Student"}</h3>
            <p>Mode</p>
          </div>
        </div>

        {!isVotingActive && (
          <div className="closed-message">Voting is currently closed by admin.</div>
        )}

        {loggedInStudent?.hasVoted && isStudent ? (
          <div className="success-card">
            <h3>Vote Submitted Successfully</h3>
            <p>You have already voted. Results are visible only to admin.</p>
          </div>
        ) : (
          <>
            <div className="candidate-grid">
              {candidates.map((candidate, index) => (
                <article
                  key={candidate.id}
                  className={
                    selectedCandidate === candidate.id
                      ? "candidate-card selected"
                      : "candidate-card"
                  }
                  onClick={() => isStudent && setSelectedCandidate(candidate.id)}
                >
                  <div className="candidate-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="avatar-frame">
                    {candidate.photo ? (
                      <img
                        src={candidate.photo}
                        alt={candidate.name}
                        className="candidate-photo"
                      />
                    ) : (
                      <div className="student-avatar">
                        <div className="hair"></div>
                        <div className="face"></div>
                        <div className="shirt"></div>
                        <div className="tie"></div>
                      </div>
                    )}
                  </div>

                  <h3>{candidate.name}</h3>

                  <p className="meta">
                    {candidate.grade} <b>•</b> {candidate.house}
                  </p>

                  <p className="statement">{candidate.slogan}</p>

                  <button className="profile-button">
                    {selectedCandidate === candidate.id ? "Selected" : "Select"}
                    <UserRound size={18} />
                  </button>

                  {isAdmin && (
                    <div className="candidate-admin-actions">
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          handleEditCandidate(candidate);
                        }}
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          handleDeleteCandidate(candidate.id);
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>

            {selectedCandidate && isStudent && (
              <div className="selected-preview glass">
                <p>You selected</p>
                <h3>{selectedName}</h3>
              </div>
            )}

            {isStudent && (
              <button
                className="submit-vote"
                onClick={handleVote}
                disabled={!isVotingActive}
              >
                Submit Vote
              </button>
            )}

            {isAdmin && (
              <p className="admin-vote-note">
                Admin can manage candidates, but only students can vote.
              </p>
            )}
          </>
        )}
      </section>

      <footer id="about" className="bottom-strip glass">
        <div className="strip-left">
          <GraduationCap size={34} />
          <p>
            <b>Students</b> login with admission number. <b>Admin</b> adds
            students and manages results.
          </p>
        </div>

        <div className="strip-divider"></div>

        <div className="strip-right">
          <Lock size={31} />
          <p>A fair election. A stronger future.</p>
        </div>
      </footer>

      <div className="made-by">Made by Srinith S</div>
    </div>
  );
}

export default App;