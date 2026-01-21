import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, apiCall } from '../context/AuthContext';

interface ProfileFormData {
    fullName: string;
    age: string;
    gender: string;
    bio: string;
    location: string;
    latitude: number;
    longitude: number;
    city: string;
}

export const useProfileForm = () => {
    const navigate = useNavigate();
    const { getUserId, setProfileComplete, logout } = useAuth();

    // Form State
    const [formData, setFormData] = useState<ProfileFormData>({
        fullName: '',
        age: '',
        gender: '',
        bio: '',
        location: '',
        latitude: 0,
        longitude: 0,
        city: ''
    });

    // Validations & Limits
    const bioLimit = 150;
    const [bioCount, setBioCount] = useState(0);

    // Photos State (Previews)
    const [mainPhoto, setMainPhoto] = useState<string | null>(null);
    const [highlightPhotos, setHighlightPhotos] = useState<(string | null)[]>([null, null, null]);

    // Photos Files (For Upload)
    const [mainPhotoFile, setMainPhotoFile] = useState<File | null>(null);
    const [highlightPhotoFiles, setHighlightPhotoFiles] = useState<(File | null)[]>([null, null, null]);

    const [isSubmitting, setIsSubmitting] = useState(false);

    // Location State
    const [locationStatus, setLocationStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    // Load initial data & Get Location
    useEffect(() => {
        // Attempt to get user location
        setLocationStatus('loading');

        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;
                // Reverse geocode to get city name (Using openstreetmap generic or placeholder)
                try {
                    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const data = await response.json();

                    const city = data.address?.city || data.address?.town || data.address?.village || "Unknown Location";
                    const country = data.address?.country || "";
                    const locationStr = `${city}, ${country}`;

                    setFormData(prev => ({
                        ...prev,
                        location: locationStr,
                        city: city,
                        latitude,
                        longitude
                    }));
                    setLocationStatus('success');
                } catch (e) {
                    console.error("Geocoding failed", e);
                    setFormData(prev => ({ ...prev, location: "Local Area", latitude, longitude }));
                    setLocationStatus('success'); // Still have coords
                }
            }, (error) => {
                console.error("Geolocation error", error);
                setLocationStatus('error');
            });
        } else {
            setLocationStatus('error');
        }
    }, []);

    // Handlers
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        if (name === 'bio') {
            if (value.length <= bioLimit) {
                setFormData(prev => ({ ...prev, [name]: value }));
                setBioCount(value.length);
            }
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleGenderSelect = (gender: string) => {
        setFormData(prev => ({ ...prev, gender }));
    };

    const handlePhotoUpload = (file: File) => {
        setMainPhotoFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
            setMainPhoto(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handleHighlightUpload = (index: number, file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            setHighlightPhotos(prev => {
                const newPhotos = [...prev];
                newPhotos[index] = reader.result as string;
                return newPhotos;
            });
            setHighlightPhotoFiles(prev => {
                const newFiles = [...prev];
                newFiles[index] = file;
                return newFiles;
            });
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log("handleSubmit triggered");

        // Basic validation
        if (!formData.fullName || !formData.age || !formData.gender) {
            console.log("Validation failed: Missing fields", formData);
            alert("Please fill in all required fields (Name, Age, Gender).");
            return;
        }

        if (!mainPhotoFile) {
            console.log("Validation failed: No main photo");
            alert("Please upload a main profile photo.");
            return;
        }

        // Note: isLoading check removed as it was blocking submissions after login navigation.
        // The userId validation below is sufficient to ensure the user is authenticated.

        setIsSubmitting(true);

        try {
            const userId = getUserId();

            if (!userId) {
                console.error("User ID missing in handleSubmit - Session lost");
                alert("Your session has expired. Please log in again.");
                logout();
                navigate('/login');
                return;
            }

            console.log("Submitting Profile for User:", userId);

            // 1. Create/Update Profile
            const profilePayload = {
                id: userId,
                full_name: formData.fullName,
                age: parseInt(formData.age, 10),
                gender: formData.gender,
                bio: formData.bio,
                city: formData.city || formData.location,
                latitude: formData.latitude,
                longitude: formData.longitude,
            };

            const profileRes = await apiCall('/profile', {
                method: 'POST',
                body: JSON.stringify(profilePayload)
            });

            if (!profileRes.ok) {
                const errData = await profileRes.json();
                console.error("Profile API Error:", errData);
                throw new Error(errData.error || "Failed to save profile data");
            }

            // 2. Upload Main Photo
            if (mainPhotoFile) {
                const mainPhotoData = new FormData();
                mainPhotoData.append('user_id', userId);
                mainPhotoData.append('photo', mainPhotoFile);
                mainPhotoData.append('is_main', 'true');

                const mainPhotoRes = await apiCall('/profile/upload-photo', {
                    method: 'POST',
                    body: mainPhotoData
                });

                if (!mainPhotoRes.ok) {
                    const errData = await mainPhotoRes.json();
                    console.error("Main Photo Upload Error:", errData);
                    throw new Error(errData.error || "Failed to upload main photo");
                }
            }

            // 3. Upload Highlight Photos
            const uploadPromises = highlightPhotoFiles.map(async (file, i) => {
                if (!file) return;

                const fd = new FormData();
                fd.append('user_id', userId);
                fd.append('photo', file);
                fd.append('is_main', 'false');

                const res = await apiCall('/profile/upload-photo', {
                    method: 'POST',
                    body: fd
                });

                if (!res.ok) {
                    const errData = await res.json();
                    console.error(`Highlight Photo ${i} Error:`, errData);
                }
            });

            await Promise.all(uploadPromises);

            // 4. Update Context & Navigate
            setProfileComplete(true);
            // Clear temp data if it exists (though we didn't use it)
            localStorage.removeItem('temp_user_data');
            navigate('/profile-feed');

        } catch (err: any) {
            console.error("Profile creation failed (Catch):", err);

            // Handle specific 401/Auth errors
            const errorMessage = err.message || "";
            if (errorMessage.includes("Invalid or expired token") || errorMessage.includes("PGRST301") || errorMessage.includes("401")) {
                alert("Your session has expired. Please log in again.");
                logout();
                navigate('/login');
                return;
            }

            alert(`Failed: ${errorMessage}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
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
    };
};
