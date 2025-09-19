import { formatCurrency } from "../helpers"
import type { OrderItem } from "../types"

type OrderTotalsProps ={
	order : OrderItem[]
}
export default function OrderTotals({order} : OrderTotalsProps) {
	const subtotalAmount =  order.reduce((total,item) => total + (item.price*item.quantity), 0)
	return (
	<>
		<div className="space-y-3">
			<h2 className="font-black text-2xl">Totales y Propina:</h2>
			<p>Subtotal a pagar: {''}
				<span className="font-bold">{formatCurrency(subtotalAmount)}</span>
			</p>
			<p>Propina: {''}
				<span className="font-bold">$0</span>
			</p>
			<p>Total a Pagar: {''}
				<span className="font-bold">$0</span>
			</p>
		</div>

		<button>

		</button>
	</>
	)
}
function useMemo(arg0: () => number, arg1: OrderItem[][]) {
	throw new Error("Function not implemented.")
}

