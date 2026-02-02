import Navbar from "./components/NavBar";
import ProductCard from "./components/ProductCard";
import './App.css'

export default function App() {
return (
<div className="min-h-screen bg-gray-100">
<Navbar />
<div className="p-6">
<ProductCard />
</div>
</div>
);
}