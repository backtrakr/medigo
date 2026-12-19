import React from 'react';
import {Clock, LogOut, Stethoscope} from 'lucide-react';
import {useAccountStatusPoller} from '../../../shared/hooks/useAccountStatus';
import Spinner from "../../../shared/components/ui/Spinner";
import {useLogout} from "../../../shared/hooks/useLogout";

const DoctorPendingVerificationPage: React.FC = () => {
    const handleLogout = useLogout();

    useAccountStatusPoller();

    return (
        <div className="portal-shell min-h-screen bg-black text-gray-100 flex flex-col items-center justify-center px-4">
            <div className="flex items-center gap-2 mb-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
                    <Stethoscope size={18}/>
                </div>
                <div>
                    <span className="text-xl font-bold text-white">Medigo</span>
                    <p className="text-xs text-blue-400 font-medium leading-none">Doctor Portal</p>
                </div>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-lg p-8 max-w-md w-full text-center">
                <div className="w-16 h-16 bg-amber-50 border border-amber-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock size={28} className="text-amber-700"/>
                </div>
                <h2 className="text-lg font-semibold text-white mb-2">Verification Pending</h2>
                <p className="text-sm text-gray-400 mb-6">
                    Your account is currently under review by our admin team. You'll be notified
                    via the platform once your verification is complete.
                </p>

                <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-left mb-4">
                    <p className="text-xs font-medium text-amber-900 mb-2">What to expect</p>
                    <ul className="text-xs text-amber-800 space-y-1.5">
                        <li>• Admin reviews your submitted credentials and documents</li>
                        <li>• Typical review time is 24–48 hours</li>
                        <li>• You'll receive a notification once approved or if action is needed</li>
                        <li>• Once approved, you can access all doctor features</li>
                    </ul>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-700 mb-6">
                    <Spinner size="sm"/>
                    <span>Checking approval status automatically...</span>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 mx-auto text-sm text-gray-400 hover:text-red-400 transition-colors"
                >
                    <LogOut size={14}/>
                    Logout
                </button>
            </div>
        </div>
    );
};

export default DoctorPendingVerificationPage;
