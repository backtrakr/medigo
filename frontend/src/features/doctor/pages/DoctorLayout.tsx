import {Outlet} from 'react-router-dom';
import DoctorSidebar from './DoctorSidebar';

const DoctorLayout: React.FC = () => (
    <div className="portal-shell min-h-screen bg-gray-50 text-gray-900">
        <DoctorSidebar/>
        <main className="min-h-screen bg-gray-50 pt-16 md:ml-60 md:pt-0">
            <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 md:py-8">
                <Outlet/>
            </div>
        </main>
    </div>
);

export default DoctorLayout;