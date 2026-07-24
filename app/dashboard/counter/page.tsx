import { CartCounter } from "@/shopping-cart";

export const metadata = {
 title: 'Shopping cart',
 description: 'Carrito',
};

export default function CounterPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <span>Productos en carrito</span>

      <CartCounter value={20} />
    </div>
  );
}