import { useDispatch } from "react-redux";
import { addToCart } from "../redux/store";


export default function ProductCard() {
const dispatch = useDispatch();


return (
<div className="max-w-sm bg-white rounded-xl shadow p-4">
<div className="h-40 bg-gray-200 rounded mb-4" />
<h2 className="text-lg font-semibold">Demo Product</h2>
<p className="text-gray-600 text-sm mb-4">Just to show Redux working</p>


<button
onClick={() => dispatch(addToCart())}
className="w-full bg-black text-white py-2 rounded-lg hover:opacity-90"
>
Add to Cart
</button>
</div>
);
}