import React from 'react';
import './StudentCard.css';

const StudentCard = ({ student }) => {
  const {
    id,
    firstName,
    lastName,
    age,
    group,
    gender,
    email,
    grade,
    isActive
  } = student;

  // Форматирование имени
  const fullName = `${firstName} ${lastName}`;
  
  // Определение статуса
  const statusText = isActive ? 'Active' : 'Inactive';
  const statusClass = isActive ? 'active' : 'inactive';
  
  // Форматирование оценки
  const gradeText = `${grade}/5.0`;
  
  // Определение иконки и текста для пола
  const genderIcon = gender === 'female' ? '♀' : '♂';
  const genderText = gender;
  const genderIconClass = gender;

  return (
    <div className="student-card">
      <div className="student-header">
        <h2 className="student-name">{fullName}</h2>
        <span className={`status-badge ${statusClass}`}>
          {statusText}
        </span>
      </div>
      <div className="student-info">
        <div className="info-row">
          <span className="label">ID:</span>
          <span className="value">#{id}</span>
        </div>
        <div className="info-row">
          <span className="label">Age:</span>
          <span className="value">{age} years</span>
        </div>
        <div className="info-row">
          <span className="label">Group:</span>
          <span className="value group-badge">{group}</span>
        </div>
        <div className="info-row">
          <span className="label">Gender:</span>
          <span className="value">
            <span className={`gender-icon ${genderIconClass}`}>
              {genderIcon}
            </span>
            {genderText}
          </span>
        </div>
        <div className="info-row">
          <span className="label">Grade:</span>
          <span className="value grade-value">{gradeText}</span>
        </div>
        <div className="info-row email-row">
          <span className="label">Email:</span>
          <a href={`mailto:${email}`} className="value email-link">
            {email}
          </a>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;