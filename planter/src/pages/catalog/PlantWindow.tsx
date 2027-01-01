import { useState, useEffect } from 'react'
import type { Plant } from '@/hooks/types';
import PlantIcons from './PlantIcons';
import PlantFavButton from './PlantFavButton';

export default function PlantWindow({plant, onExpand, onToggleFav}) {
  const path = "/catalog-photos/";

  return (
    <div className="plant-window">
      <div className="plant-photo">
        <img src={path + plant.url}></img>
        <PlantFavButton plantid={plant.id} faved={plant.faved} onToggle={onToggleFav}/>
      </div>
      <div className="title">
        <h3>{plant.name}</h3>
        <h4>łac. {plant.name_lac}</h4>
        <h5>rodzina: {plant.type}</h5>
      </div>
      <PlantIcons key={plant.id} plant={plant}></PlantIcons>
      <div className="button">
        <button className="btn-more" onClick={onExpand}>&gt; WIĘCEJ INFORMACJI &lt;</button>
      </div>
    </div>
  )
}