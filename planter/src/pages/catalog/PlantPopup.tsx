import { useState, useEffect, useRef } from 'react'
import type { Plant } from '@/hooks/types';
import PlantIcons from './PlantIcons';
import PlantFavButton from './PlantFavButton';

export default function PlantPopup({plant, onClose, onToggleFav}) {
  const path = "/catalog-photos/";

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    dialog.showModal();
    closeButtonRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  const handleBackdropClick = (
    event: React.MouseEvent<HTMLDialogElement>
  ) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="plant-popup"
      aria-labelledby="plant-title"
      onClick={handleBackdropClick}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }} 
      >
      <div className="plant-photo-popup">
        <img src={path + plant.url}></img>
        <PlantFavButton plantid={plant.id} faved={plant.faved} onToggle={onToggleFav}/>
        <PlantIcons key={plant.id} plant={plant}></PlantIcons>
      </div>
      <hr/>
      <div className="plant-info-card">
        <div className="title-popup">
          <div>
            <h3>{plant.name}</h3>
            <h4>łac. {plant.name_lac}</h4>
            <h5>rodzina: {plant.type}</h5>
          </div>
          <button className="popup-close" onClick={onClose}>X</button>
        </div>
        <div className="infos">
          <h4 className="desc">{plant.desc}</h4>
          <section>
            <h3>Warunki i zapotrzebowanie</h3>
            <ul>
              <li><strong>Nasłonecznienie:</strong> {plant.light_alt}</li>
              <li><strong>Nawodnienie:</strong> {plant.water_alt}</li>
              <li><strong>Gleba:</strong> {plant.soil.map(s => s.name).join(', ')}</li>
              <li><strong>Temperatura:</strong> {plant.temp_min} - {plant.temp_max} °C</li>
              <li><strong>pH gleby:</strong> {plant.ph_min} - {plant.ph_max}</li>
            </ul>
          </section>
          <section>
            <h3>Uprawa i wzrost</h3>
            <ul>
              <li><strong>Trudność dbania:</strong> {plant.care_diff}/5</li>
              <li><strong>Okres siania:</strong> {plant.planting_time}</li>
              <li><strong>Długość wzrostu:</strong> {plant.growing_time}</li>
            </ul>
          </section>
          <section>
            <h3>Pielęgnacja</h3>
            <p><strong>Nawożenie:</strong> {plant.fert}</p>
            <p><strong>Dbanie:</strong> {plant.care_desc}</p>
          </section>
        </div>
      </div>
    </dialog>
  )
}