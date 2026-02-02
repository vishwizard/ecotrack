import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

export default function Navbar() {
const count = useSelector((state: RootState) => state.cart.count);

return (
<nav className="flex items-center justify-between px-6 py-4 bg-white shadow">
<h1 className="text-xl font-bold">MyStore</h1>


<div className="relative">
<span className="text-2xl">🛒</span>
{count > 0 && (
<span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
{count}
</span>
)}
</div>
</nav>
);
}