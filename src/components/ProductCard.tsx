import { motion } from "framer-motion";
import { ShoppingCart, Eye, Heart, Zap } from "lucide-react";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  commonName: string;
  price: number;
  image: string;
  rarity: string;
  description: string;
  stats: {
    size: string;
    venom: string;
    difficulty: string;
  };
}

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
}

const rarityColors = {
  "Raro": "from-blue-500 to-cyan-500",
  "Épico": "from-purple-500 to-pink-500",
  "Legendario": "from-yellow-500 to-orange-500",
  "Mítico": "from-red-500 to-purple-600"
};

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleAddToCart = () => {
    onAddToCart();
    console.log(`Added ${product.name} to cart`);
  };

  return (
    <motion.div
      className="relative bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 group"
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Rarity badge */}
      <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${rarityColors[product.rarity as keyof typeof rarityColors]} text-white`}>
        {product.rarity}
      </div>

      {/* Like button */}
      <motion.button
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 backdrop-blur-sm"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsLiked(!isLiked)}
      >
        <Heart 
          className={`w-5 h-5 ${isLiked ? 'text-red-500 fill-current' : 'text-gray-400'}`} 
        />
      </motion.button>

      {/* Product image area */}
      <div className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
        <motion.div
          className="text-8xl"
          animate={isHovered ? { 
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {product.image}
        </motion.div>
        
        {/* Animated particles */}
        {isHovered && (
          <div className="absolute inset-0">
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-red-400 rounded-full"
                initial={{
                  x: Math.random() * 300,
                  y: Math.random() * 200,
                  opacity: 0
                }}
                animate={{
                  x: Math.random() * 300,
                  y: Math.random() * 200,
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.1
                }}
              />
            ))}
          </div>
        )}

        {/* Hover overlay */}
        <motion.div
          className="absolute inset-0 bg-black/60 flex items-center justify-center space-x-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button
            className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Eye className="w-6 h-6 text-white" />
          </motion.button>
          <motion.button
            className="p-3 bg-gradient-to-r from-red-600 to-purple-600 rounded-full hover:from-red-500 hover:to-purple-500 transition-all"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-6 h-6 text-white" />
          </motion.button>
        </motion.div>
      </div>

      {/* Product info */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-1">{product.commonName}</h3>
        <p className="text-sm text-gray-400 italic mb-3">{product.name}</p>
        <p className="text-gray-300 text-sm mb-4 line-clamp-2">{product.description}</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center">
            <div className="text-xs text-gray-400">Tamaño</div>
            <div className="text-sm font-semibold text-white">{product.stats.size}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">Veneno</div>
            <div className="text-sm font-semibold text-yellow-400">{product.stats.venom}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">Nivel</div>
            <div className="text-sm font-semibold text-purple-400">{product.stats.difficulty}</div>
          </div>
        </div>

        {/* Price and action */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-white">${product.price.toLocaleString()}</span>
            <span className="text-sm text-gray-400 ml-1">MXN</span>
          </div>
          <motion.button
            className="px-4 py-2 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white font-semibold rounded-lg transition-all flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Agregar</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;