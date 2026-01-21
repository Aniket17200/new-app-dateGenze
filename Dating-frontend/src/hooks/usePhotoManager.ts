import { useState, useEffect, useCallback } from 'react';
import { useAuth, apiCall } from '../context/AuthContext';

export interface Photo {
    id: string;
    photoUrl: string;
    storagePath: string;
    isMain: boolean;
    displayOrder: number;
    status: string;
    createdAt: string;
}

export const usePhotoManager = () => {
    const { getUserId } = useAuth();
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Fetch photos
    const fetchPhotos = useCallback(async () => {
        const userId = getUserId();
        if (!userId) {
            setError("Not authenticated");
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);
            const response = await apiCall(`/photos?user_id=${userId}`, {
                method: 'GET'
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to fetch photos');
            }

            const data = await response.json();
            console.log("[Photos] Loaded:", data.photos?.length || 0);

            const transformedPhotos: Photo[] = (data.photos || []).map((p: any) => ({
                id: p.id,
                photoUrl: p.photo_url,
                storagePath: p.storage_path,
                isMain: p.is_main,
                displayOrder: p.display_order,
                status: p.status,
                createdAt: p.created_at
            }));

            setPhotos(transformedPhotos);
            setError(null);
        } catch (err: any) {
            console.error("[Photos] Error:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [getUserId]);

    useEffect(() => {
        fetchPhotos();
    }, [fetchPhotos]);

    // Upload a new photo
    const uploadPhoto = useCallback(async (file: File, isMain: boolean = false) => {
        const userId = getUserId();
        if (!userId) return null;

        try {
            setIsUploading(true);

            const formData = new FormData();
            formData.append('photo', file);
            formData.append('user_id', userId);
            formData.append('is_main', isMain ? 'true' : 'false');

            // Use fetch directly since we need FormData
            const token = localStorage.getItem('token');
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/profile/upload-photo`, {
                method: 'POST',
                headers: {
                    'Authorization': token ? `Bearer ${token}` : ''
                },
                body: formData
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to upload photo');
            }

            const data = await response.json();
            console.log("[Photos] Uploaded:", data.url);

            // Refresh photo list
            await fetchPhotos();
            return data.url;
        } catch (err: any) {
            console.error("[Photos] Upload error:", err);
            setError(err.message);
            return null;
        } finally {
            setIsUploading(false);
        }
    }, [getUserId, fetchPhotos]);

    // Delete a photo
    const deletePhoto = useCallback(async (photoId: string) => {
        const userId = getUserId();
        if (!userId) return false;

        try {
            const response = await apiCall('/photos', {
                method: 'DELETE',
                body: JSON.stringify({
                    photo_id: photoId,
                    user_id: userId
                })
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to delete photo');
            }

            // Update local state
            setPhotos(prev => prev.filter(p => p.id !== photoId));
            return true;
        } catch (err: any) {
            console.error("[Photos] Delete error:", err);
            setError(err.message);
            return false;
        }
    }, [getUserId]);

    // Set a photo as main
    const setAsMain = useCallback(async (photoId: string) => {
        const userId = getUserId();
        if (!userId) return false;

        try {
            const response = await apiCall('/photos/main', {
                method: 'POST',
                body: JSON.stringify({
                    photo_id: photoId,
                    user_id: userId
                })
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to set main photo');
            }

            // Update local state
            setPhotos(prev => prev.map(p => ({
                ...p,
                isMain: p.id === photoId
            })));
            return true;
        } catch (err: any) {
            console.error("[Photos] Set main error:", err);
            setError(err.message);
            return false;
        }
    }, [getUserId]);

    // Reorder photos
    const reorderPhotos = useCallback(async (photoIds: string[]) => {
        const userId = getUserId();
        if (!userId) return false;

        try {
            const response = await apiCall('/photos/reorder', {
                method: 'POST',
                body: JSON.stringify({
                    user_id: userId,
                    photo_ids: photoIds
                })
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to reorder photos');
            }

            // Update local state order
            setPhotos(prev => {
                const ordered: Photo[] = [];
                photoIds.forEach((id, index) => {
                    const photo = prev.find(p => p.id === id);
                    if (photo) {
                        ordered.push({ ...photo, displayOrder: index });
                    }
                });
                return ordered;
            });
            return true;
        } catch (err: any) {
            console.error("[Photos] Reorder error:", err);
            setError(err.message);
            return false;
        }
    }, [getUserId]);

    const mainPhoto = photos.find(p => p.isMain) || photos[0];

    return {
        photos,
        mainPhoto,
        isLoading,
        isUploading,
        error,
        uploadPhoto,
        deletePhoto,
        setAsMain,
        reorderPhotos,
        refreshPhotos: fetchPhotos
    };
};
