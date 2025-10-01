import axios from 'axios';
import { useState } from 'react';
import { faker } from '@faker-js/faker';

export function useStudent() {
  const [students, setStudents] = useState([]);
  const BASE_URL = 'http://localhost:3000';

  async function getAllStudents() {
    const students = await axios.get(`${BASE_URL}/students`);

    setStudents(students.data);
  }

  async function getAllStudentGraduationInfo() {
    const students = await axios.get(`${BASE_URL}/students/v2`);

    setStudents(students.data);
  }

  async function createStudent() {
    const student = {
      firstName: faker.name.firstName(),
      lastName: faker.name.lastName()
    };
    
    console.log(student);
    const response = await axios.post(`${BASE_URL}/students/v3`, student);

    setStudents(prev => [...prev, response.data]);
  }

  async function deleteStudent() {
    const response = await axios.delete(`${BASE_URL}`);

    setStudents(prev => {
      return prev.filter(student => student.id !== response.data.id);
    });
  }

  return {
    students,
    getAllStudents,
    getAllStudentGraduationInfo,
    createStudent,
    deleteStudent,
  };
}