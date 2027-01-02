import PlantWindow from "./catalog/PlantWindow";
import PlantPopup from "./catalog/PlantPopup";
import "@/styles/catalog-style.css";
import "@/styles/catalog-popup-style.css";
import "@/styles/catalog-responsive.css";
import "@/styles/catalog-search.css";
import usePlants from '@/hooks/usePlantWindowData';
import { useState } from 'react';
import PlantSearch from "./catalog/PlantSearch";
import { useProfile } from '@/hooks/useProfile';

export default function Catalog() {
  const { profile, loadingProfile } = useProfile();
  const { plants, error, loading, toggleFav } = usePlants(loadingProfile ? undefined : (profile?.id ?? null));
  const [keyword, setKeyword] = useState("");
  const [selectedPlantId, setSelectedPlantId] = useState<number | null>(null);
  const selectedPlant = plants.find(p => p.id === selectedPlantId) ?? null;

  if (loading || loadingProfile) {
    return <p>Ładowanie...</p>
  }
  if (error) console.error(error);
  

  const filteredPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(keyword.toLowerCase()) ||
    plant.name_lac.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <main>
    <div className="catalog">
      <h2>Katalog roślin</h2>
      <div className="searchbar">
        <PlantSearch placeholder="Szukaj..." keyword={keyword} setKeyword={setKeyword}></PlantSearch>
      </div>
      {filteredPlants.length > 0 ? (
        <div className="plant-container">
          {filteredPlants.map((plant) => (
            <PlantWindow key={plant.id} plant={plant} onExpand={() => setSelectedPlantId(plant.id)} onToggleFav={toggleFav}/>
          ))}
        </div>
        ):(
          <>
          <p className="no-plant">Poszukiwanej rośliny nie ma w katalogu.</p>
            <div className="plant-container">
              <pre> </pre>
            </div>
          </>
        )}
      {selectedPlant && (
        <PlantPopup plant={selectedPlant} onClose={() => setSelectedPlantId(null)} onToggleFav={toggleFav}/>
      )}
    </div>
    </main>
  )
}
