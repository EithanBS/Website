import React from 'react';
import StudentDashboard from '../../../components/dashboard/StudentDashboard';

const StudentPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
            <h1 className="text-3xl font-bold mb-4">Student Dashboard</h1>
            <StudentDashboard />
        </div>
    );
};

export default StudentPage;