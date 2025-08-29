import type { OrderItem } from "../types"

type OrderContentsProps = {
	order : OrderItem[]
}

export default function OrderContents({order} : OrderContentsProps) {
	return (
		<div>
			<h2 className='font-black text-4xl'>Consumo</h2>
			<div className="space-y-3 mt-5">
				{order.length === 0 ? 
					<p className="text-center">La orden está vacía</p> : 
					(order.map(item=>(
						<div key={item.id} className="flex justify-between">
							<div className="flex">
								<p className="px-3">{item.quantity}</p>
								<p className="px-3">${item.price}</p>
								<p className="px-3">{item.name}</p>
							</div>
							<p className="px-3">${item.price * item.quantity}</p>
						</div>
					)))
				}
					<div>
						<p className="font-black py-5 text-2xl text-right">
							${order.reduce((total, item) => total + (item.price * item.quantity), 0)}
						</p>
					</div>
			</div>
		</div>
	)
}
