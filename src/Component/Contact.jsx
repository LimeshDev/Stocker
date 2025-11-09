import React from "react";
import './Contact.css';

export default function Contact() {
  const employees = [
    { name: "John Doe", role: "CEO", email: "john@example.com", phone: "+0123456789", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Jane Smith", role: "CFO", email: "jane@example.com", phone: "+0123456788", img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { name: "Michael Lee", role: "CTO", email: "michael@example.com", phone: "+0123456787", img: "https://randomuser.me/api/portraits/men/56.jpg" },
    { name: "Emily Davis", role: "HR Manager", email: "emily@example.com", phone: "+0123456786", img: "https://randomuser.me/api/portraits/women/68.jpg" }
  ];

  return (
    <section className="contact-section">
      <div className="container">
        <h2 className="section-title">Our Team</h2>
        <p className="section-desc">
          Meet our dedicated employees who make everything possible. We are committed to excellence in every service.
        </p>

        <div className="employee-grid">
          {employees.map((emp, index) => (
            <div className="employee-card" key={index}>
              <div className="employee-img">
                <img src={emp.img} alt={emp.name} />
              </div>
              <div className="employee-info">
                <h3>{emp.name}</h3>
                <p className="role">{emp.role}</p>
                <p className="contact">✉ {emp.email}</p>
                <p className="contact">📞 {emp.phone}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
