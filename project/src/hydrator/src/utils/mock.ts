export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export const generateProducts = (count: number, startId: number): Product[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: startId + i,
    title: `Item ${startId + i}`,
    price: Math.floor(Math.random() * 500) + 50,
    category: i % 3 === 0 ? 'Electronics' : i % 2 === 0 ? 'Fashion' : 'Home',
    image: `https://picsum.photos/seed/${startId + i}/400/400`,
    description: "High quality product description goes here."
  }));
};