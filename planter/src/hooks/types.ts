export type Plant = {
    id: number
    name: string
    name_lac: string
    type: string
    light: number
    light_alt: string
    water: number
    water_alt: string
    soil: {
        id: number
        name: string
    }
    url: string
    water_freq: number
    drainage: number
    temp_min: number
    temp_max: number
    ph_min: number
    ph_max: number
    desc: string
    fert: string
    care_desc: string
    care_diff: number
    planting_time: string
    growing_time: string
    faved: boolean
}