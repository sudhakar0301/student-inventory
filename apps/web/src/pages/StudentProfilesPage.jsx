import { useEffect, useState } from 'react';
import { apiGet, apiSend } from '../services/api';

const emptyForm = {
    customerId: 'c1',
    name: '',
    classGrade: '',
    schoolName: '',
    age: 0,
    gender: '',
    heightCm: 0,
    weightKg: 0,
};

export default function StudentProfilesPage() {
    const [students, setStudents] = useState([]);
    const [selected, setSelected] = useState('s1');
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [recommendations, setRecommendations] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [isEditing, setIsEditing] = useState(false);

    const loadStudents = () => {
        apiGet('/api/v1/students/c1').then((data) => {
            setStudents(data);
            if (data.length > 0) {
                setSelected((prev) => prev || data[0].id);
            }
        }).catch(console.error);
    };

    useEffect(() => {
        loadStudents();
    }, []);

    useEffect(() => {
        if (!selected) return;
        apiGet(`/api/v1/recommendations/${selected}`).then((data) => {
            setRecommendations(data.recommended);
            setSelectedStudent(data.student);
        }).catch(console.error);
    }, [selected]);

    const addStudent = async () => {
        const payload = {
            ...form,
            age: Number(form.age),
            heightCm: Number(form.heightCm),
            weightKg: Number(form.weightKg),
        };
        if (isEditing && selected) {
            await apiSend(`/api/v1/students/${selected}`, 'PUT', payload);
            setIsEditing(false);
        } else {
            await apiSend('/api/v1/students', 'POST', payload);
        }
        setForm(emptyForm);
        loadStudents();
    };

    const startEdit = (student) => {
        setSelected(student.id);
        setForm({
            customerId: student.customerId,
            name: student.name,
            classGrade: student.classGrade,
            schoolName: student.schoolName,
            age: student.age,
            gender: student.gender,
            heightCm: student.heightCm,
            weightKg: student.weightKg,
        });
        setIsEditing(true);
    };

    const deleteStudent = async (studentId) => {
        await apiSend(`/api/v1/students/${studentId}`, 'DELETE', {});
        if (selected === studentId) {
            setSelected('');
            setSelectedStudent(null);
            setRecommendations([]);
        }
        loadStudents();
    };

    return (
        <section className="student-theme page">
            <h2>Student Profile Studio</h2>
            <p>Create and manage student profiles with child-friendly UX.</p>

            <article className="card top-gap">
                <img className="hero-image" src="/assets/student-fun.svg" alt="Student profile and recommendation illustration" />
            </article>

            <div className="grid-3">
                <article className="card">
                    <h3>Total Student Profiles</h3>
                    <p>{students.length}</p>
                </article>
                <article className="card">
                    <h3>Selected Class</h3>
                    <p>{selectedStudent ? selectedStudent.classGrade : '-'}</p>
                </article>
                <article className="card">
                    <h3>Suggested Products</h3>
                    <p>{recommendations.length}</p>
                </article>
            </div>

            <article className="card grid-2">
                <label>Student Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                <label>Class<input value={form.classGrade} onChange={(e) => setForm({ ...form, classGrade: e.target.value })} /></label>
                <label>School<input value={form.schoolName} onChange={(e) => setForm({ ...form, schoolName: e.target.value })} /></label>
                <label>Age<input type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} /></label>
                <label>Gender<input value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} /></label>
                <label>Height (cm)<input type="number" value={form.heightCm} onChange={(e) => setForm({ ...form, heightCm: e.target.value })} /></label>
                <label>Weight (kg)<input type="number" value={form.weightKg} onChange={(e) => setForm({ ...form, weightKg: e.target.value })} /></label>
            </article>
            <div className="row top-gap">
                <button className="btn-primary" onClick={addStudent}>{isEditing ? 'Update Student' : 'Add Student'}</button>
                {isEditing ? <button className="btn-secondary" onClick={() => { setIsEditing(false); setForm(emptyForm); }}>Cancel Edit</button> : null}
            </div>

            <div className="grid-3">
                {students.map((student) => (
                    <article key={student.id} className="card">
                        <h3>{student.name}</h3>
                        <p>Class: {student.classGrade}</p>
                        <p>School: {student.schoolName}</p>
                        <p>Height/Weight: {student.heightCm}cm / {student.weightKg}kg</p>
                        <div className="row">
                            <button className="btn-secondary" onClick={() => setSelected(student.id)}>View Recommendations</button>
                            <button className="btn-secondary" onClick={() => startEdit(student)}>Edit</button>
                            <button className="btn-secondary" onClick={() => deleteStudent(student.id)}>Delete</button>
                        </div>
                    </article>
                ))}
            </div>

            <h3>Suggested Products</h3>
            <div className="grid-3">
                {recommendations.map((item) => (
                    <article key={item.id} className="card">
                        <h4>{item.name}</h4>
                        <p>Rs. {item.price}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
