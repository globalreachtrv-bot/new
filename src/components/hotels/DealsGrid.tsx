
import { DealCard } from "./DealCard";

interface Deal {
  title: string;
  description: string;
  price: string;
  image: string;
}

interface DealsGridProps {
  deals: Deal[];
  onDealClick: (title: string) => void;
}

export const DealsGrid = ({ deals, onDealClick }: DealsGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-[1400px] mx-auto">
      {deals.map((deal, index) => (
        <DealCard
          key={index}
          title={deal.title}
          description={deal.description}
          price={deal.price}
          image={deal.image}
          index={index}
          onClick={() => onDealClick(deal.title)}
        />
      ))}
    </div>
  );
};
