"use client";
import React from "react";
import styles from "./styles.module.css";

interface User {
  id: number;
  name: string;
  email: string;
  dateOfBirth: string;
  jobTitle: string;
  phone: string;
  status: "active" | "inactive";
  joinDate: string;
}

function UsersTab() {
  const usersData: User[] = [
    {
      id: 1,
      name: "Darlene Robertson",
      email: "darlene.robertson@example.com",
      dateOfBirth: "02/07/1971",
      jobTitle: "Dog Trainer",
      phone: "+1 (555) 123-4567",
      status: "active",
      joinDate: "01/15/2023",
    },
    {
      id: 2,
      name: "Ronald Richards",
      email: "ronald.richards@example.com",
      dateOfBirth: "28/03/1968",
      jobTitle: "Marketing Head",
      phone: "+1 (555) 234-5678",
      status: "active",
      joinDate: "02/20/2023",
    },
    {
      id: 3,
      name: "Jenone Bell",
      email: "jenone.bell@example.com",
      dateOfBirth: "12/08/1985",
      jobTitle: "President of Sales",
      phone: "+1 (555) 345-6789",
      status: "active",
      joinDate: "03/10/2023",
    },
    {
      id: 4,
      name: "Annette Black",
      email: "annette.black@example.com",
      dateOfBirth: "19/11/1989",
      jobTitle: "Product Manager",
      phone: "+1 (555) 456-7890",
      status: "active",
      joinDate: "04/05/2023",
    },
    {
      id: 5,
      name: "Marvin McKinney",
      email: "marvin.mckinney@example.com",
      dateOfBirth: "07/06/1976",
      jobTitle: "Software Engineer",
      phone: "+1 (555) 567-8901",
      status: "active",
      joinDate: "05/12/2023",
    },
    {
      id: 6,
      name: "Floyd Miles",
      email: "floyd.miles@example.com",
      dateOfBirth: "14/09/1982",
      jobTitle: "UX Designer",
      phone: "+1 (555) 678-9012",
      status: "inactive",
      joinDate: "06/18/2023",
    },
    {
      id: 7,
      name: "Theresa Webb",
      email: "theresa.webb@example.com",
      dateOfBirth: "25/12/1990",
      jobTitle: "Business Analyst",
      phone: "+1 (555) 789-0123",
      status: "active",
      joinDate: "07/22/2023",
    },
    {
      id: 8,
      name: "Bessie Cooper",
      email: "bessie.cooper@example.com",
      dateOfBirth: "30/04/1987",
      jobTitle: "Data Scientist",
      phone: "+1 (555) 890-1234",
      status: "active",
      joinDate: "08/30/2023",
    },
    {
      id: 9,
      name: "Ralph Edwards",
      email: "ralph.edwards@example.com",
      dateOfBirth: "11/01/1979",
      jobTitle: "DevOps Engineer",
      phone: "+1 (555) 901-2345",
      status: "active",
      joinDate: "09/14/2023",
    },
    {
      id: 10,
      name: "Cameron Williamson",
      email: "cameron.williamson@example.com",
      dateOfBirth: "03/05/1993",
      jobTitle: "QA Engineer",
      phone: "+1 (555) 012-3456",
      status: "inactive",
      joinDate: "10/08/2023",
    },
    {
      id: 11,
      name: "Courtney Henry",
      email: "courtney.henry@example.com",
      dateOfBirth: "16/07/1988",
      jobTitle: "HR Manager",
      phone: "+1 (555) 123-9876",
      status: "active",
      joinDate: "11/02/2023",
    },
    {
      id: 12,
      name: "Brooklyn Simmons",
      email: "brooklyn.simmons@example.com",
      dateOfBirth: "22/10/1991",
      jobTitle: "Financial Analyst",
      phone: "+1 (555) 234-9876",
      status: "active",
      joinDate: "12/11/2023",
    },
  ];

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.tableHeader}>#</th>
            <th className={styles.tableHeader}>Name</th>
            <th className={styles.tableHeader}>Email</th>
            <th className={styles.tableHeader}>Job Title</th>
            <th className={styles.tableHeader}>Phone</th>
            <th className={styles.tableHeader}>Status</th>
            <th className={styles.tableHeader}>Join Date</th>
          </tr>
        </thead>
        <tbody>
          {usersData.map((user) => (
            <tr key={user.id} className={styles.tableRow}>
              <td className={styles.tableCell}>{user.id}</td>
              <td className={styles.tableCell}>{user.name}</td>
              <td className={styles.tableCell}>{user.email}</td>
              <td className={styles.tableCell}>{user.jobTitle}</td>
              <td className={styles.tableCell}>{user.phone}</td>
              <td className={styles.tableCell}>
                <span className={user.status === "active" ? styles.statusActive : styles.statusInactive}>
                  {user.status}
                </span>
              </td>
              <td className={styles.tableCell}>{user.joinDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTab;
