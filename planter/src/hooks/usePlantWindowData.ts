import { useState, useEffect } from 'react'
import { supabase } from '../utils/supabase'
import { Plant } from './types'
import { useFavPlantsIDs } from './useFavPlantsIDs'

export default function usePlants(userId?: number) {
    const [rawPlants, setRawPlants] = useState<Omit<Plant, 'faved'>[]>([])
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    const { favIds, toggleFav } = useFavPlantsIDs(userId)

    useEffect(() => {
        async function getPlants() {
            const { data, error } = await supabase
                .from('plant')
                .select(`id,name,name_lac,plant_type:type(name),photo_url,
                    light,light_type:light(name),watering_requirement,low_high:watering_requirement(name),plant_soil(soil_id,soil(id,name)),
                    watering_frequency,soil_drainage, temp_min, temp_max, ph_min, ph_max, description, fertilization, care_description, care_difficulty, planting_time, growing_time
                `)
            if (error) {
                setError(error.message)
            } else if (data) {
                setRawPlants(
                    data.map((plant: any) => ({
                        id: plant.id,
                        name: plant.name,
                        name_lac: plant.name_lac,
                        type: plant.plant_type?.name ?? '',
                        light: plant.light,
                        light_alt: plant.light_type?.name ?? '',
                        water: plant.watering_requirement,
                        water_alt: plant.low_high?.name ?? '',
                        soil: plant.plant_soil?.map((ps: any) => ({
                            id: ps.soil?.id,
                            name: ps.soil?.name
                        })) ?? [],
                        url: plant.photo_url,
                        water_freq: plant.watering_frequency,
                        drainage: plant.soil_drainage,
                        temp_min: plant.temp_min,
                        temp_max: plant.temp_max,
                        ph_min: plant.ph_min,
                        ph_max: plant.ph_max,
                        desc: plant.description,
                        fert: plant.fertilization,
                        care_desc: plant.care_description,
                        care_diff: plant.care_difficulty,
                        planting_time: plant.planting_time,
                        growing_time: plant.growing_time,
                    }))
                )
            }
            setLoading(false)
        }
        getPlants()
    }, [])

    const plants: Plant[] = rawPlants.map(plant => ({
        ...plant,
        faved: favIds.includes(plant.id)
    }))

    return { plants, error, loading, toggleFav }
}