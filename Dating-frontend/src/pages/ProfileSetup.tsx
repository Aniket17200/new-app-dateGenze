import React from "react";
import { useProfileForm } from "../hooks/useProfileForm";
import ClayInput from "../components/profile_setup/ClayInput";
import GenderSelect from "../components/profile_setup/GenderSelect";
import PhotoUploader from "../components/profile_setup/PhotoUploader";
import HighlightSlot from "../components/profile_setup/HighlightSlot";

const ProfileSetup: React.FC = () => {
    const {
        formData,
        mainPhoto,
        highlightPhotos,
        bioCount,
        bioLimit,
        locationStatus,
        isSubmitting,
        handleChange,
        handleGenderSelect,
        handlePhotoUpload,
        handleHighlightUpload,
        handleSubmit,
    } = useProfileForm();

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-x-hidden selection:bg-primary/20 min-h-screen flex flex-col">
            {/* Background Elements */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-200/20 rounded-full blur-3xl"></div>
            </div>

            {/* Header */}
            <header className="flex items-center justify-between border-b border-slate-100 bg-white/80 backdrop-blur-md px-6 py-4 sticky top-0 z-50">
                <div className="flex items-center gap-3">
                    <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                        <span className="material-symbols-outlined">favorite</span>
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-slate-900">VibeCheck</h2>
                </div>
                <div className="flex items-center gap-4">
                    <button className="hidden sm:flex text-slate-500 font-bold text-sm hover:text-primary transition-colors">
                        Help Center
                    </button>
                    <button className="flex items-center justify-center rounded-full h-10 px-6 bg-slate-100 text-slate-700 text-sm font-bold hover:bg-slate-200 transition-colors">
                        Log Out
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow flex justify-center py-8 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-6xl flex flex-col gap-8">
                    {/* Progress Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-dashed border-slate-200">
                        <div className="flex flex-col gap-2 max-w-xl">
                            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
                                Let's Get the <span className="text-primary">Vibe Check</span>
                            </h1>
                            <p className="text-slate-500 text-lg font-medium">
                                Fill in your deets to start matching. Don't be shy.
                            </p>
                        </div>
                        <div className="w-full md:w-64 flex flex-col gap-2">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-900 text-sm font-bold">Profile Strength</span>
                                <span className="text-primary text-sm font-bold">Level 1</span>
                            </div>
                            <div className="h-4 rounded-full bg-slate-200 overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-primary to-blue-400 w-[30%] shadow-[0_0_10px_rgba(19,91,236,0.5)]"></div>
                            </div>
                            <p className="text-slate-400 text-xs text-right font-medium">
                                Just getting started!
                            </p>
                        </div>
                    </div>

                    <form className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12" onSubmit={handleSubmit}>
                        {/* Left Column: Photos */}
                        <div className="lg:col-span-5 flex flex-col gap-8">
                            <PhotoUploader photoUrl={mainPhoto} onUpload={handlePhotoUpload} />

                            {/* Secondary Photos Grid (Visual only for now) */}
                            <div className="bg-white rounded-3xl p-6 shadow-card border border-slate-100">
                                <h3 className="text-xl font-bold text-slate-900 mb-4">The Highlights</h3>
                                <div className="grid grid-cols-3 gap-3">
                                    {/* Map over slots */}
                                    {highlightPhotos.map((photo, i) => (
                                        <HighlightSlot
                                            key={i}
                                            photoUrl={photo}
                                            onUpload={(file) => handleHighlightUpload(i, file)}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Data Inputs */}
                        <div className="lg:col-span-7 flex flex-col gap-6">
                            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-card border border-slate-100 flex flex-col gap-8 h-full">
                                {/* Basic Info */}
                                <div className="space-y-6">
                                    <h3 className="text-2xl font-bold text-slate-900">The Basics</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <ClayInput
                                            label="Full Name"
                                            name="fullName"
                                            placeholder="e.g. Alex Rivera"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                        />
                                        <ClayInput
                                            label="Age"
                                            name="age"
                                            type="number"
                                            placeholder="24"
                                            value={formData.age}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <GenderSelect selected={formData.gender} onSelect={handleGenderSelect} />

                                {/* Bio */}
                                <div className="space-y-2 grow">
                                    <div className="flex justify-between items-end px-2">
                                        <label className="text-sm font-bold text-slate-700" htmlFor="bio">
                                            Your Bio (Keep it 100)
                                        </label>
                                        <span className="text-xs text-slate-400 font-medium">
                                            {bioCount}/{bioLimit}
                                        </span>
                                    </div>
                                    <div className="relative h-full min-h-[160px]">
                                        <textarea
                                            id="bio"
                                            name="bio"
                                            value={formData.bio}
                                            onChange={handleChange}
                                            className="w-full h-full p-6 rounded-3xl text-slate-900 placeholder:text-slate-400 font-medium bg-white border-2 border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.03),0_0_0_1px_rgba(0,0,0,0.05)] transition-all focus:outline-none focus:border-primary focus:shadow-[0_4px_12px_rgba(19,91,236,0.15)] focus:-translate-y-0.5 text-lg resize-none"
                                            placeholder="I'm the type of person who..."
                                        ></textarea>
                                        <div className="absolute bottom-4 right-4 flex gap-2">
                                            <button
                                                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-primary transition-colors"
                                                title="Add Emoji"
                                                type="button"
                                            >
                                                <span className="material-symbols-outlined">
                                                    sentiment_satisfied
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Location Badge */}
                                <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                                    <span className="material-symbols-outlined text-primary">location_on</span>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-slate-900">
                                            Current Location
                                        </span>
                                        <span className="text-xs text-slate-500">
                                            {formData.location || "Detecting location..."}
                                        </span>
                                    </div>
                                    <div className="ml-auto flex items-center">
                                        {locationStatus === 'loading' && <span className="text-xs text-primary font-bold animate-pulse">Locating...</span>}
                                        {locationStatus === 'success' && <span className="material-symbols-outlined text-green-500">check_circle</span>}
                                        {locationStatus === 'error' && <span className="material-symbols-outlined text-red-500" title="Location access denied">error</span>}
                                    </div>
                                    <div
                                        className="hidden w-12 h-8 rounded-full bg-cover bg-center shadow-sm border border-white"
                                        style={{
                                            backgroundImage:
                                                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuABLqW5eGOHVF4Ls_6jQtofuZbMW2C6UJw2e9KC-ez5jtPL8iWkXGTlcLbwclN0ulW0dKB88bS4bS1aZJokWhI3oZ217lnb2naLuxg9oBEn1nkockHsj5aQgER204E2QrGlID4qr_MUiFGz0tgUc9Mwqz5bGoF_hi58L8q5gtM_EOqS7q2yTH3kulnMRrYhQNcc3vU0_HhdQoa7CBUgTAaAfEfMprF4-8NpEwRNBVnX2FymtcsqRk-8VVfgRt6PSZufh5bldV42Vmk')",
                                        }}
                                    ></div>
                                </div>

                                {/* CTA */}
                                <div className="pt-4">
                                    <button
                                        disabled={isSubmitting}
                                        className="w-full h-16 rounded-full bg-primary text-white text-xl font-black tracking-wide shadow-[0_6px_0_0_#0d41a8] hover:bg-primary-dark/90 hover:shadow-[0_4px_0_0_#0d41a8] active:shadow-none active:translate-y-[6px] transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                                        type="submit"
                                    >
                                        {isSubmitting ? 'Saving...' : 'Save & Continue'}
                                        {!isSubmitting && <span className="material-symbols-outlined font-black">
                                            arrow_forward
                                        </span>}
                                    </button>
                                    <p className="text-center text-slate-400 text-sm font-medium mt-4">
                                        By clicking Save, you agree to our{" "}
                                        <a
                                            className="text-primary underline decoration-2 underline-offset-2"
                                            href="#"
                                        >
                                            Vibe Guidelines
                                        </a>
                                        .
                                    </p>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default ProfileSetup;
