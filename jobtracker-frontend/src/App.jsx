import "./App.css";
import { useState, useEffect } from "react";

import ApplicationCard
from "./components/ApplicationCard";

import ApplicationForm
from "./components/ApplicationForm";

function App() {

  const [companyName, setCompanyName] =
    useState("");

  const [role, setRole] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [appliedDate, setAppliedDate] =
    useState("");

  const [applications, setApplications] =
    useState([]);

  const [editId, setEditId] =
    useState(null);
  const [searchTerm, setSearchTerm] =
    useState("");

const [filterStatus, setFilterStatus] =
    useState("All");

  const loadApplications = async () => {

    const response = await fetch(
      "http://localhost:8080/all"
    );

    const data =
      await response.json();

    setApplications(data);
  };

  useEffect(() => {

    loadApplications();

  }, []);

  const addApplication = async () => {

    try {

      const application = {

        companyName,
        role,
        status,
        appliedDate
      };

      await fetch(

        editId
          ? `http://localhost:8080/update/${editId}`
          : "http://localhost:8080/add",

        {

          method:
            editId ? "PUT" : "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify(
            application
          )
        }
      );

      loadApplications();

      alert(

        editId
          ? "Application Updated"
          : "Application Added Successfully"
      );

      setCompanyName("");
      setRole("");
      setStatus("");
      setAppliedDate("");

      setEditId(null);

    } catch(error) {

      console.log(error);

      alert("Error Occurred");
    }
  };

  const deleteApplication = async (id) => {

    await fetch(
      `http://localhost:8080/delete/${id}`,
      {

        method: "DELETE"
      }
    );

    loadApplications();
  };

  const editApplication = (app) => {

    setCompanyName(
      app.companyName
    );

    setRole(
      app.role
    );

    setStatus(
      app.status
    );

    setAppliedDate(
      app.appliedDate
    );

    setEditId(app.id);
  };
  const filteredApplications =
  applications.filter((app) => {

    const matchesSearch =

      app.companyName
        .toLowerCase()

        .includes(
          searchTerm.toLowerCase()
        );

    const matchesStatus =

      filterStatus === "All"

      ||

      app.status === filterStatus;

    return (
      matchesSearch &&
      matchesStatus
    );
  });
  const totalApplications =
  applications.length;

const interviewCount =
  applications.filter(

    (app) =>
      app.status === "Interview"

  ).length;

const selectedCount =
  applications.filter(

    (app) =>
      app.status === "Selected"

  ).length;

const rejectedCount =
  applications.filter(

    (app) =>
      app.status === "Rejected"

  ).length;

  return (

  <div className="container">

    <h1>JobTracker Application</h1>

    <div className="search-bar">

      <input

        type="text"

        placeholder="Search Company..."

        value={searchTerm}

        onChange={(e) =>
          setSearchTerm(
            e.target.value
          )
        }
      />

      <select

        value={filterStatus}

        onChange={(e) =>
          setFilterStatus(
            e.target.value
          )
        }
      >

        <option value="All">
          All Status
        </option>

        <option value="Applied">
          Applied
        </option>

        <option value="Interview">
          Interview
        </option>

        <option value="Selected">
          Selected
        </option>

        <option value="Rejected">
          Rejected
        </option>

      </select>

    </div>

    <ApplicationForm

      companyName={companyName}
      setCompanyName={setCompanyName}

      role={role}
      setRole={setRole}

      status={status}
      setStatus={setStatus}

      appliedDate={appliedDate}
      setAppliedDate={setAppliedDate}

      addApplication={addApplication}

      editId={editId}
    />

    <div className="stats-container">

      <div className="stat-card">

        <h2>
          {totalApplications}
        </h2>

        <p>
          Total Applications
        </p>

      </div>

      <div className="stat-card">

        <h2>
          {interviewCount}
        </h2>

        <p>
          Interviews
        </p>

      </div>

      <div className="stat-card">

        <h2>
          {selectedCount}
        </h2>

        <p>
          Selected
        </p>

      </div>

      <div className="stat-card">

        <h2>
          {rejectedCount}
        </h2>

        <p>
          Rejected
        </p>

      </div>

    </div>

    <div className="applications-list">

      {
        filteredApplications.map((app) => (

          <ApplicationCard

            key={app.id}

            app={app}

            editApplication={
              editApplication
            }

            deleteApplication={
              deleteApplication
            }
          />
        ))
      }

    </div>

  </div>
);
}
export default App;
