import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  onAddToCart: () => void;
}

const products = [
  {
    id: 1,
    name: "Pandinus imperator",
    commonName: "Emperador Africano",
    price: 2500,
    image: "🦂",
    rarity: "Legendario",
    description: "El rey de los escorpiones africanos. Imponente presencia y carácter único.",
    stats: { size: "20cm", venom: "Bajo", difficulty: "Intermedio" }
  },
  {
    id: 2,
    name: "Heterometrus spinifer",
    commonName: "Gigante Malayo",
    price: 1800,
    image: "🦂",
    rarity: "Épico",
    description: "Escorpión de gran tamaño con pinzas poderosas y temperamento dócil.",
    stats: { size: "18cm", venom: "Muy Bajo", difficulty: "Principiante" }
  },
  {
    id: 3,
    name: "Androctonus australis",
    commonName: "Cola Gorda del Sahara",
    price: 3200,
    image: "🦂",
    rarity: "Mítico",
    description: "Especie extremadamente peligrosa y hermosa del desierto del Sahara.",
    stats: { size: "12cm", venom: "Extremo", difficulty: "Experto" }
  },
  {
    id: 4,
    name: "Leiurus quinquestriatus",
    commonName: "Acechador Mortal",
    price: 4500,
    image: "🦂",
    rarity: "Mítico",
    description: "Uno de los escorpiones más venenosos del mundo. Solo para expertos.",
    stats: { size: "10cm", venom: "Letal", difficulty: "Maestro" }
  },
  {
    id: 5,
    name: "Hottentotta hottentotta",
    commonName: "Escorpión del Congo",
    price: 1200,
    image: "🦂",
    rarity: "Raro",
    description: "Especie robusta y adaptable, perfecta para coleccionistas novatos.",
    stats: { size: "8cm", venom: "Moderado", difficulty: "Principiante" }
  },
  {
    id: 6,
    name: "Parabuthus transvaalicus",
    commonName: "Escorpión Gigante del Kalahari",
    price: 2800,
    image: "🦂",
    rarity: "Legendario",
    description: "Impresionante escorpión sudafricano con veneno potente.",
    stats: { size: "14cm", venom: "Alto", difficulty: "Avanzado" }
  }
];

const ProductGrid = ({ onAddToCart }: ProductGridProps) => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
            COLECCIÓN EXCLUSIVA
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Cada espécimen ha sido cuidadosamente seleccionado por nuestros expertos aracnólogos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;