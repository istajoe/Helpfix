// src/components/JobsTable.tsx
import React from "react";
import "../styles/welcomeBanner.css";

const JobsTable: React.FC = () => {
  const jobs = [
    {
      id: 1,
      task: "Assemble IKEA desk",
      status: "Completed",
      date: "2025-12-10",
    },
    { id: 2, task: "Fix sink", status: "Pending", date: "2025-12-11" },
  ];

  return (
    <div className="jobs-table">
      <h3>Recent Jobs</h3>
      <table>
        <thead>
          <tr>
            <th>Task</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>{job.task}</td>
              <td>{job.status}</td>
              <td>{job.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobsTable;
