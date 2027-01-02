import { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase'

export function useFavPlantsIDs(userId?: number) {
    const [favIds, setFavIds] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (userId === undefined) return;

        if (!userId) {
            setFavIds([]);
            setLoading(false);
            return;
        }

        async function getFavIds() {
            setLoading(true);
            const { data, error: idError } = await supabase
                .from('fav_plant')
                .select('plant_id')
                .eq('user_id', userId);

            if (idError) {
                setError(idError.message);
            } else {
                setFavIds((data ?? []).map(item => item.plant_id));
            }
            setLoading(false);
        }

        getFavIds();
    }, [userId]);

    // Funkcja do przełączania ulubionych
    const toggleFav = async (plantId: number) => {
        if (!userId) return;

        const isCurrentlyFaved = favIds.includes(plantId);

        setFavIds(prev =>
            isCurrentlyFaved
                ? prev.filter(id => id !== plantId)
                : [...prev, plantId]
        );

        if (isCurrentlyFaved) {
            const { error: delError } = await supabase
                .from('fav_plant')
                .delete()
                .eq('plant_id', plantId)
                .eq('user_id', userId);

            if (delError) {
                setError(delError.message);
                setFavIds(prev => [...prev, plantId]);
            }
        } else {
            const { error: insError } = await supabase
                .from('fav_plant')
                .insert({ plant_id: plantId, user_id: userId });

            if (insError) {
                setError(insError.message);
                setFavIds(prev => prev.filter(id => id !== plantId));
            }
        }
    };
    
    return { favIds, loading, error, toggleFav };
}