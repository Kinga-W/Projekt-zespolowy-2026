import { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase'

export function useFavPlantsIDs(userId?: number) {
    const [favIds, setFavIds] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (userId === undefined) {
            return;
        }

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

    return { favIds, loading, error };
}