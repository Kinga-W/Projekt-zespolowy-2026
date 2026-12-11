import type { Garden as GardenType } from '@/hooks/useGardens';
import GardenGrid from './GardenGrid';

type Props = {
  gardens: GardenType[];
};

export default function Garden({ gardens }: Props) {
  return (
    <div className="gardens-container">
      {gardens.map((garden) => (
        <section className="garden-section" key={garden.id}>
          <GardenGrid garden={garden} />
        </section>
      ))}
    </div>
  );
}