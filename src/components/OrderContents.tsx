import { formatCurrency } from "../helpers"
import type { MenuItem, OrderItem } from "../types"

type OrderContentsProps = {
	order : OrderItem[],
	removeItem : (id:MenuItem['id']) => void
}

export default function OrderContents({order, removeItem} : OrderContentsProps) {
	return (
		<div>
			<h2 className='font-black text-4xl'>Consumo</h2>
			<div className="space-y-3 mt-10">
				{order.length === 0 ? 
					<p className="text-center">La orden está vacía</p> : 
					(order.map(item=>(
						<div key={item.id} className="flex justify-between py-2 border-t border-gray-200 last-of-type:border-b">
							<div className="flex items-center">
								<div>
									<p>cant.</p>
									<p className="px-3">{item.quantity}</p>
								</div>
								<p className="px-3">{formatCurrency (item.price)}</p>
								<p className="px-3">{item.name}</p>
							</div>
							<div className="flex items-center">
								<p className="px-3 font-black">{formatCurrency(item.price * item.quantity)}</p>
								<button className="bg-red-400 w-8 h-8 rounded-lg text-white font-black" onClick={() => removeItem(item.id)}>X</button>
							</div>
						</div>
					)))
				}
					<div>
						<p className="font-black py-5 text-2xl text-right">
							{formatCurrency(order.reduce((total, item) => total + (item.price * item.quantity), 0))}
						</p>
					</div>
			</div>
		</div>
	)
}
