import { useState, useEffect } from 'react'
import type { Plant } from '@/hooks/types';
import PlantIcons from './PlantIcons';

export default function PlantFavButton({userid, plantid, faved}) {
  const [isFaved, setIsFaved] = useState(faved);
  //on click -> check if id plant is in faved in table with user id
  // hook to find plant in table by plant.id and user.id if nothing returns then add
  const toggleFav = () => {
    if (!userid) return; //Popup ostrzegający że trzeba sie zalogować do tej funkcji
    //console.log('Kliknięto roślinę o ID:', plantid, "Dla uzytkownika: ", userid);
    if (isFaved){
      setIsFaved(false);
    } else {
      setIsFaved(true);
    }
  };

  return(
    <button className={`btn-fav ${isFaved ? 'faved' : ''}`} onClick={toggleFav}>
      <svg viewBox="0 0 24 24" width="24" height="24">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    </button>
  )
}