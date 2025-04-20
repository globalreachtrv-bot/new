
import { motion } from "framer-motion";

interface Price {
  type: string;
  price: string;
}

interface PricesProps {
  prices: Price[];
}

export const Prices = ({ prices }: PricesProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {prices.map((price, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white/95 p-6 rounded-xl shadow-lg"
        >
          <h3 className="text-xl font-tajawal font-bold text-primary mb-2">
            {price.type}
          </h3>
          <p className="text-accent font-tajawal font-bold">
            {price.price}
          </p>
        </motion.div>
      ))}
    </div>
  );
};
