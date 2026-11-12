import { MetricCard, MetricCardProps, OrderTable } from "@components/admin";
import { useLayout } from "@components/layout/index.layout";
import { AppRoutes } from "@routes";
import { OrderType } from "@shared/types";
import { useAdminOrder, useAdminProduct, useAdminUser } from "@stores/admin";
import { DollarSign, Package, ShoppingBag, Users } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function DashboardPage() {
	const { products } = useAdminProduct();
	const { orders } = useAdminOrder();
	const { profile } = useAdminUser();

	const { setTitle } = useLayout();

	useEffect(() => {
		setTitle("Overview");
	}, []);

	// Analytics calculations
	const totalRevenue = orders.reduce(
		(sum, o) => sum + (o.price?.totalAmount || 0),
		0,
	);
	const pendingOrders = orders.filter(
		(o) =>
			o.status === OrderType.Status.PLACED ||
			o.status === OrderType.Status.PREPARING,
	).length;
	const outOfStockCount = products.filter(
		(p) => !p.availability?.inStock || p.availability?.isDeactivated,
	).length;

	const recentOrders = orders.slice(0, 5);

	const metricCardList: MetricCardProps[] = [
		{
			title: "Total Revenue",
			value: `₹${totalRevenue.toLocaleString("en-IN", {
				minimumFractionDigits: 0,
			})}`,
			subtitle: `${orders.length} orders total`,
			icon: <DollarSign className="w-5 h-5" />,
			colorScheme: "emerald",
		},
		{
			title: "Active Orders",
			value: pendingOrders,
			subtitle: "Needs dispatch/fulfillment",
			icon: <ShoppingBag className="w-5 h-5" />,
			colorScheme: "amber",
			badge: pendingOrders > 0 ? "Action Needed" : "All Clear",
		},
		{
			title: "Live Products",
			value: products.length,
			subtitle: `${outOfStockCount} out of stock`,
			icon: <Package className="w-5 h-5" />,
			colorScheme: "indigo",
		},
		{
			title: "Customers List",
			value: profile.length,
			subtitle: "Registered users",
			icon: <Users className="w-5 h-5" />,
			colorScheme: "blue",
		},
	];

	return (
		<>
			{/* Metric KPI cards */}
			<div className="gap-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
				{metricCardList.map(
					(
						{ title, colorScheme, icon, subtitle, value, badge },
						index,
					) => (
						<MetricCard
							title={title}
							icon={icon}
							value={value}
							badge={badge}
							subtitle={subtitle}
							colorScheme={colorScheme}
							key={index}
						/>
					),
				)}
			</div>

			{/* Quick Actions & Recent Orders */}
			<div className="space-y-3 pt-2">
				<div className="flex justify-between items-center">
					<div>
						<h3 className="font-bold text-slate-900 text-base">
							Recent Orders
						</h3>
						<p className="text-slate-500 text-xs">
							Latest customer orders requiring immediate
							processing
						</p>
					</div>
					<Link
						to={AppRoutes.admin.orders.index}
						className="inline-flex items-center gap-1 font-semibold text-emerald-600 hover:text-emerald-700 text-xs hover:underline transition-colors"
					>
						<span>View all orders</span>
						<span aria-hidden="true">→</span>
					</Link>
				</div>

				<OrderTable orders={recentOrders} />
			</div>
		</>
	);
}
