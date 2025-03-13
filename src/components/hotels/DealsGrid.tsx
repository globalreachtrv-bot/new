
import { DealCard } from "./DealCard";
import { motion } from "framer-motion";

interface Deal {
  title: string;
  description: string;
  price: string;
  image: string;
  link?: string; // Make link optional
}

interface DealsGridProps {
  deals: Deal[];
  onDealClick: (title: string) => void;
  onBookNow?: (deal: { title: string; price: string }) => void;
  showCornerLabels?: boolean;
  showSaleLabels?: boolean;
}

export const DealsGrid = ({ 
  deals, 
  onDealClick, 
  onBookNow,
  showCornerLabels = false,
  showSaleLabels = false
}: DealsGridProps) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      className="mt-10"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {deals.map((deal, index) => (
          <motion.div
            key={index}
            variants={item}
            className="h-full"
          >
            <DealCard
              title={deal.title}
              description={deal.description}
              price={deal.price}
              bookNowText={deal.title.includes("London") || deal.title.includes("لندن") ? "Explore" : "Book Now"}
              image={deal.image}
              index={index}
              onClick={() => onDealClick(deal.title)}
              onBookNow={onBookNow ? () => onBookNow(deal) : undefined}
              showCornerLabel={showCornerLabels}
              showSaleLabel={showSaleLabels && index % 3 === 0} // Add sale labels to some cards
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
