import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getAllStudents, deleteStudent } from '../services/api';

const StudentList = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (location.state && location.state.message) {
            setMessage(location.state.message);
            window.history.replaceState({}, document.title); // Clean up state
            setTimeout(() => setMessage(''), 3000);
        }
        loadStudents();
    }, [search, location]);

    const loadStudents = () => {
        getAllStudents(search).then((response) => {
            setStudents(response.data);
        }).catch(error => {
            console.error("Error fetching students:", error);
        });
    };

    const handleDelete = (id) => {
        if(window.confirm('Are you sure you want to delete this student?')) {
            deleteStudent(id).then(() => {
                setMessage('Student deleted successfully!');
                setTimeout(() => setMessage(''), 3000);
                loadStudents();
            }).catch(error => {
                console.error("Error deleting student:", error);
            });
        }
    };

    return (
        <div className="container animate-fade-in">
            {message && (
                <div style={{ backgroundColor: 'var(--secondary)', color: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', textAlign: 'center', fontWeight: '500', boxShadow: 'var(--shadow-md)' }}>
                    {message}
                </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ color: 'var(--dark-light)', fontSize: '1.75rem', fontWeight: '700', margin: 0 }}>Student Directory</h2>
                <div style={{ width: '300px' }}>
                    <input 
                        type="text" 
                        placeholder="Search by name or course..." 
                        className="form-control"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>
            <div className="table-responsive">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Phone</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.length > 0 ? (
                            students.map(student => (
                                <tr key={student.id}>
                                    <td>{student.id}</td>
                                    <td style={{ fontWeight: '500' }}>{student.name}</td>
                                    <td>{student.email}</td>
                                    <td>
                                        <span style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: '600' }}>
                                            {student.course}
                                        </span>
                                    </td>
                                    <td>{student.phone}</td>
                                    <td>
                                        <div className="actions">
                                            <Link to={`/edit-student/${student.id}`} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem' }}>Edit</Link>
                                            <button onClick={() => handleDelete(student.id)} className="btn btn-danger" style={{ padding: '0.4rem 0.8rem' }}>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center" style={{ padding: '3rem' }}>
                                    <h4 style={{ color: 'var(--gray)', marginBottom: '1rem' }}>No Students Found</h4>
                                    <Link to="/add-student" className="btn btn-primary">Add Your First Student</Link>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentList;
