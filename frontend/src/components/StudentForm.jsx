import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { createStudent, getStudentById, updateStudent } from '../services/api';

const StudentForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [course, setCourse] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if(id) {
            getStudentById(id).then((response) => {
                const student = response.data;
                setName(student.name);
                setEmail(student.email);
                setCourse(student.course);
                setPhone(student.phone);
            }).catch(error => {
                console.error("Error fetching student:", error);
            });
        }
    }, [id]);

    const saveOrUpdateStudent = (e) => {
        e.preventDefault();
        
        // Basic Validation
        if(name.trim().length < 3) {
            return setError('Name must be at least 3 characters long.');
        }
        if(!/^\d{10}$/.test(phone.trim())) {
            return setError('Phone number must be exactly 10 digits.');
        }
        
        setError('');
        const student = { name, email, course, phone };

        if(id) {
            updateStudent(id, student).then(() => {
                navigate('/', { state: { message: 'Student updated successfully!' } });
            }).catch(error => {
                console.error("Error updating student:", error);
                setError('Failed to update student. Please try again.');
            });
        } else {
            createStudent(student).then(() => {
                navigate('/', { state: { message: 'Student saved successfully!' } });
            }).catch(error => {
                console.error("Error saving student:", error);
                setError('Failed to save student. Please try again.');
            });
        }
    };

    const title = () => {
        if(id) {
            return <h2 className="mb-4 text-center" style={{ color: 'var(--dark-light)' }}>Update Student</h2>;
        } else {
            return <h2 className="mb-4 text-center" style={{ color: 'var(--dark-light)' }}>Add Student</h2>;
        }
    }

    return (
        <div className="container animate-fade-in" style={{ maxWidth: '600px' }}>
            <div className="card">
                {title()}
                {error && (
                    <div style={{ backgroundColor: '#FEE2E2', color: 'var(--danger)', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.875rem', border: '1px solid #FCA5A5' }}>
                        {error}
                    </div>
                )}
                <form onSubmit={saveOrUpdateStudent}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input
                            type="text"
                            placeholder="Enter student name"
                            className="form-control"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Email Id</label>
                        <input
                            type="email"
                            placeholder="Enter email address"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Course</label>
                        <input
                            type="text"
                            placeholder="Enter course name"
                            className="form-control"
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input
                            type="text"
                            placeholder="Enter phone number"
                            className="form-control"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1, padding: '0.75rem' }}>
                            {id ? 'Update Student' : 'Save Student'}
                        </button>
                        <Link to="/" className="btn btn-outline" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '0.75rem' }}>
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StudentForm;
