import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/students';

export const getAllStudents = (search = '') => {
    return axios.get(BASE_URL + (search ? `?search=${search}` : ''));
};

export const createStudent = (student) => {
    return axios.post(BASE_URL, student);
};

export const getStudentById = (studentId) => {
    return axios.get(BASE_URL + '/' + studentId);
};

export const updateStudent = (studentId, student) => {
    return axios.put(BASE_URL + '/' + studentId, student);
};

export const deleteStudent = (studentId) => {
    return axios.delete(BASE_URL + '/' + studentId);
};
