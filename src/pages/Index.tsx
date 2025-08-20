import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Zap, Shield, Award } from "lucide-react";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [cartItems, setCartItems] = useState(0);

  const addToCart = () => {
    setCartItems(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.02"%3E%3Ccircle cx="30" cy="30" r="1"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
      
      <Header cartItems={cartItems} />
      <HeroSection />
      <ProductGrid onAddToCart={addToCart} />
      <Footer />
    </div>
  );
};

export default Index;