import { useState } from "react";
import { ProfileDetail } from "../data/ProfileDetail";
import CloseIcon from '@mui/icons-material/Close';
import { ToastContainer, toast } from "react-toastify";

const ProfileBox = () => {
    const [openEditBox, setOpenEditBox] = useState(false);
    const [openChangePasswordBox, setOpenChangePassword] = useState(false);
    const [profiles, setProfiles] = useState([...ProfileDetail]);
    const [profileData, setProfileData] = useState({ ...ProfileDetail[0] });
    const [passwordForm, setPasswordForm] = useState({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [passwordError, setPasswordError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setProfileData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setPasswordForm(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        setProfiles(prev =>
            prev.map((profile, index) =>
                index === 0 ? { ...profileData } : profile
            )
        );

        setOpenEditBox(false);

        toast.success("Profile updated successfully!");
    };

    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setPasswordError("");

        const { oldPassword, newPassword, confirmPassword } = passwordForm;

        if (oldPassword !== profileData.password) {
            setPasswordError("Old password is incorrect!");
            return;
        }

        if (newPassword !== confirmPassword) {
            setPasswordError("New password is not match to confirm password, please try again.");
            return;
        }

        if (!newPassword.trim()) {
            setPasswordError("New password cannot be empty");
            return;
        }

        setProfileData(prev => ({
            ...prev,
            password: newPassword,
        }));

        // Reset & close
        setPasswordForm({
            oldPassword: "",
            newPassword: "",
            confirmPassword: "",
        });

        setOpenChangePassword(false);

        toast.success("Password updated successfully");

    }
    return (
        <div className="bg-gray-800 h-full rounded-xl pb-5">
            <ToastContainer position="top-right" />
            <h2 className="text-[25px] p-3 font-bold">
                Profile
            </h2>
            <div className="flex justify-between border-gray-600 border m-5 rounded-lg p-3">
                <div className="flex justify-center items-center gap-5">
                    <img
                        src={profileData.imgUrl}
                        className="w-20 h-20 rounded-full object-cover"
                    />
                    <div className="flex flex-col sm:text-left text-center gap-1.5">
                        <h3 className="mb-2 text-lg font-semibold">
                            {profileData.username}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1 md:gap-3">
                            <p className="text-sm text-gray-500 dark:text-gray-400">{profileData.position}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{profileData.country}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="space-y-3 border-gray-600 border m-5 rounded-lg p-3 shadow-xs bg-background md:p-6 relative">
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-3">
                    <div>
                        <h2 className="text-[20px] font-bold">
                            Personal Information
                        </h2>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-7 2xl:gap-x-32">
                            <div>
                                <p className="text-sm text-gray-500">First Name</p>
                                <p>{profileData.fName}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Last Name</p>
                                <p>{profileData.lName}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p>{profileData.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Phone</p>
                                <p>{profileData.phone}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Position</p>
                                <p>{profileData.position}</p>
                            </div>
                        </div>
                    </div>
                    <button
                        className="flex items-center justify-center gap-2 rounded-2xl border border-gray-500 px-4 py-3 text-sm font-medium hover:bg-gray-300 hover:text-gray-800 lg:inline-flex lg:w-auto"
                        onClick={() => setOpenEditBox(true)}>
                        Edit
                    </button>
                </div>
                {openEditBox && (
                    <div className="fixed inset-0 flex items-center justify-center overflow-y-auto modal z-99999">
                        <div className="fixed inset-0 h-full w-full bg-gray-400/50 backdrop-blur-[32px]" />
                        <div className="relative w-full rounded-3xl bg-gray-900 max-w-175 m-4">
                            <button
                                className="absolute right-3 top-3 z-999 flex h-9.5 w-9.5 items-center justify-center rounded-full transition-colors dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white sm:right-6 sm:top-6 sm:h-11 sm:w-11"
                                onClick={() => setOpenEditBox(false)}>
                                <CloseIcon />
                            </button>
                            <div>
                                <div className="relative w-full p-4 overflow-y-auto rounded-3xl bg-gray-900 lg:p-11">
                                    <div className="px-2 pr-14">
                                        <h2 className="mb-2 text-xl font-semibold">Edit Personal Information</h2>
                                    </div>
                                    <form onSubmit={handleEditSubmit} className="flex flex-col">
                                        <div className="px-2 overflow-y-auto custom-scrollbar">
                                            <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                                                <div className="col-span-2 lg:col-span-1">
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-400">
                                                        First Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 focus:border-brand-300 border-gray-700 bg-gray-900 text-white/90 focus:border-brand-800"
                                                        name="fName"
                                                        value={profileData.fName}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                                <div className="col-span-2 lg:col-span-1">
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-400">
                                                        Last Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 focus:border-brand-300 border-gray-700 bg-gray-900 text-white/90 focus:border-brand-800"
                                                        name="lName"
                                                        value={profileData.lName}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                                <div className="col-span-2 lg:col-span-1">
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-400">
                                                        Phone No
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 focus:border-brand-300 border-gray-700 bg-gray-900 text-white/90 focus:border-brand-800"
                                                        name="phone"
                                                        value={profileData.phone}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                                <div className="col-span-2 lg:col-span-1">
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-400">
                                                        Position
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 focus:border-brand-300 border-gray-700 bg-gray-900 text-white/90 focus:border-brand-800"
                                                        name="position"
                                                        value={profileData.position}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 px-2 mt-6">
                                            <button className="font-medium gap-2 rounded-lg transition px-4 py-3 text-sm text-gray-400 bg-gray-800 ring-gray-800 hover:bg-white/3 hover:text-gray-300">
                                                Close
                                            </button>
                                            <button
                                                className="font-medium gap-2 rounded-lg transition px-4 py-3 text-sm bg-blue-500 shadow-theme-xs hover:bg-blue-600 disabled:bg-blue-300"
                                                type="submit">
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className="space-y-3 border-gray-600 border m-5 rounded-lg p-3 shadow-xs bg-background md:p-6 relative">
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-3">
                    <div>
                        <h2 className="text-[20px] font-bold">
                            Security
                        </h2>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-7 2xl:gap-x-32">
                            <div>
                                <p className="text-sm text-gray-500">Password</p>
                                <p>{"•".repeat(profileData.password.length)}</p>
                            </div>
                        </div>
                    </div>
                    <button
                        className="flex items-center justify-center gap-2 rounded-2xl border border-gray-500 px-4 py-3 text-sm font-medium hover:bg-gray-300 hover:text-gray-800 lg:inline-flex lg:w-auto"
                        onClick={() => setOpenChangePassword(true)}>
                        Change Password
                    </button>
                </div>
                {openChangePasswordBox && (
                    <div className="fixed inset-0 flex items-center justify-center overflow-y-auto modal z-99999">
                        <div className="fixed inset-0 h-full w-full bg-gray-400/50 backdrop-blur-[32px]" />
                        <div className="relative w-full rounded-3xl bg-gray-900 max-w-175 m-4">
                            <button
                                className="absolute right-3 top-3 z-999 flex h-9.5 w-9.5 items-center justify-center rounded-full transition-colors dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white sm:right-6 sm:top-6 sm:h-11 sm:w-11"
                                onClick={() => setOpenChangePassword(false)}>
                                <CloseIcon />
                            </button>
                            <div>
                                <div className="relative w-full p-4 overflow-y-auto rounded-3xl bg-gray-900 lg:p-11">
                                    <div className="px-2 pr-14">
                                        <h2 className="mb-2 text-xl font-semibold">Change Password</h2>
                                    </div>
                                    <form onSubmit={handlePasswordSubmit} className="flex flex-col">
                                        <div className="px-2 overflow-y-auto custom-scrollbar">
                                            <div className="grid grid-cols-1 gap-x-6 gap-y-5">
                                                <div className="col-span-2 lg:col-span-1">
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-400">
                                                        Old Password
                                                    </label>
                                                    <input
                                                        type="password"
                                                        className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 focus:border-brand-300 border-gray-700 bg-gray-900 text-white/90 focus:border-brand-800"
                                                        name="oldPassword"
                                                        value={passwordForm.oldPassword}
                                                        onChange={handlePasswordChange}
                                                    />
                                                </div>
                                                <div className="col-span-2 lg:col-span-1">
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-400">
                                                        New Password
                                                    </label>
                                                    <input
                                                        type="password"
                                                        className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 focus:border-brand-300 border-gray-700 bg-gray-900 text-white/90 focus:border-brand-800"
                                                        name="newPassword"
                                                        value={passwordForm.newPassword}
                                                        onChange={handlePasswordChange}
                                                    />
                                                </div>
                                                <div className="col-span-2 lg:col-span-1">
                                                    <label className="mb-1.5 block text-sm font-medium text-gray-400">
                                                        Confirm Password
                                                    </label>
                                                    <input
                                                        type="password"
                                                        className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 focus:border-brand-300 border-gray-700 bg-gray-900 text-white/90 focus:border-brand-800"
                                                        name="confirmPassword"
                                                        value={passwordForm.confirmPassword}
                                                        onChange={handlePasswordChange}
                                                    />
                                                </div>
                                            </div>
                                            {passwordError && (
                                                <p className="px-2 text-sm text-red-400">
                                                    {passwordError}
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-3 px-2 mt-6">
                                            <button 
                                                onClick={() => setOpenChangePassword(false)}
                                                className="font-medium gap-2 rounded-lg transition px-4 py-3 text-sm text-gray-400 bg-gray-800 ring-gray-800 hover:bg-white/3 hover:text-gray-300">
                                                Close
                                            </button>
                                            <button
                                                className="font-medium gap-2 rounded-lg transition px-4 py-3 text-sm bg-blue-500 shadow-theme-xs hover:bg-blue-600 disabled:bg-blue-300"
                                                type="submit">
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProfileBox;