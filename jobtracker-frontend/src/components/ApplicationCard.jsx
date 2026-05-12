function ApplicationCard({

  app,
  editApplication,
  deleteApplication

}) {

  return (

    <div className="application-card">

      <h3>
        {app.companyName}
      </h3>

      <p>
        {app.role}
      </p>

     <span
  className={`status-badge ${app.status.toLowerCase()}`}
>

  {app.status}

</span>
      <button
        onClick={() =>
          editApplication(app)
        }
      >

        Edit

      </button>

      <button
        onClick={() =>
          deleteApplication(app.id)
        }
      >

        Delete

      </button>

    </div>
  );
}

export default ApplicationCard;