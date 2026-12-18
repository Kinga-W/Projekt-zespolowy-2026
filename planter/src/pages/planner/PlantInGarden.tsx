import type { Plant as PlantType } from '@/hooks/usePlantWindowData';

type Props = {
  plant: PlantType;
};

export default function PlantInGarden({ plant }: Props) {
  const path = '/catalog-photos/';

  return (
    <div className="plant">
      <img
        src={path + plant.url}
        title={plant.name}
        alt={plant.name}
      />
    </div>
  );
}