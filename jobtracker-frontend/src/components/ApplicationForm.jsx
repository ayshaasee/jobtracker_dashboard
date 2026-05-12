function ApplicationForm({

  companyName,
  setCompanyName,

  role,
  setRole,

  status,
  setStatus,

  appliedDate,
  setAppliedDate,

  addApplication,

  editId

}) {

  return (

    <div className="form-container">

      <input
        type="text"
        placeholder="Company Name"

        value={companyName}

        onChange={(e) =>
          setCompanyName(
            e.target.value
          )
        }
      />

      <input
        type="text"
        placeholder="Role"

        value={role}

        onChange={(e) =>
          setRole(
            e.target.value
          )
        }
      />

      <select

        value={status}

        onChange={(e) =>
          setStatus(
            e.target.value
          )
        }
      >

        <option value="">
          Select Status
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

      <input

        type="date"

        value={appliedDate}

        onChange={(e) =>
          setAppliedDate(
            e.target.value
          )
        }
      />

      <button
        onClick={addApplication}
      >

        {
          editId
            ? "Update Application"
            : "Add Application"
        }

      </button>

    </div>
  );
}

export default ApplicationForm;