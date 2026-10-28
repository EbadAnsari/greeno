import { Order, Profile } from "@shared/types";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const generateInvoicePDF = (
	order: Order,
	userProfile?: Profile,
): string => {
	const doc = new jsPDF({
		orientation: "portrait",
		unit: "mm",
		format: "a4",
	});

	const rawId = order.oid.replace("#", "");
	const invoiceNumber = `INV-${rawId}`;

	// Top Banner Accent
	doc.setFillColor(46, 125, 50); // #2e7d32
	doc.rect(0, 0, 210, 5, "F");

	// Company Name & Tagline
	doc.setFont("helvetica", "bold");
	doc.setFontSize(22);
	doc.setTextColor(46, 125, 50);
	doc.text("UPGRADE MANDI", 14, 18);

	doc.setFont("helvetica", "normal");
	doc.setFontSize(9);
	doc.setTextColor(100, 116, 139);
	doc.text("Fresh Produce · Next-Morning Harvest Delivery", 14, 23);
	doc.text("Nagpur, Maharashtra, India · support@upgrademandi.com", 14, 27);

	// Invoice Badge & Metadata (Top Right)
	doc.setFont("helvetica", "bold");
	doc.setFontSize(14);
	doc.setTextColor(31, 41, 55);
	doc.text("TAX INVOICE", 196, 18, { align: "right" });

	doc.setFont("helvetica", "normal");
	doc.setFontSize(8.5);
	doc.setTextColor(75, 85, 99);
	doc.text(`Invoice No: ${invoiceNumber}`, 196, 23, { align: "right" });
	doc.text(`Order ID: #${rawId}`, 196, 27, { align: "right" });
	doc.text(`Date & Time: ${order.createdAt}`, 196, 31, { align: "right" });

	// Divider Line
	doc.setDrawColor(229, 231, 235);
	doc.setLineWidth(0.4);
	doc.line(14, 35, 196, 35);

	// --- CUSTOMER & DELIVERY ADDRESS SECTION ---
	let y = 42;

	// Box Left: CUSTOMER DETAILS
	doc.setFillColor(249, 250, 251);
	doc.roundedRect(14, y, 88, 36, 2, 2, "F");
	doc.setDrawColor(229, 231, 235);
	doc.roundedRect(14, y, 88, 36, 2, 2, "D");

	doc.setFont("helvetica", "bold");
	doc.setFontSize(9);
	doc.setTextColor(46, 125, 50);
	doc.text("CUSTOMER DETAILS", 18, y + 6);

	doc.setFont("helvetica", "bold");
	doc.setFontSize(9.5);
	doc.setTextColor(31, 41, 55);
	const custName =
		order.deliveryDetails.address?.details.fullName ||
		userProfile?.fullName ||
		"Valued Customer";
	doc.text(custName, 18, y + 12);

	doc.setFont("helvetica", "normal");
	doc.setFontSize(8.5);
	doc.setTextColor(75, 85, 99);
	doc.text(
		`Mobile: ${order.deliveryDetails.address?.details.mobileNumber || userProfile?.mobileNumber || "Not provided"}`,
		18,
		y + 17,
	);
	doc.text(`Email: ${userProfile?.email || "Not provided"}`, 18, y + 22);
	doc.text(
		`Goal: ${userProfile?.primaryHealthGoal || "Daily Health Produce"}`,
		18,
		y + 27,
	);

	// Box Right: DELIVERY ADDRESS
	doc.setFillColor(249, 250, 251);
	doc.roundedRect(108, y, 88, 36, 2, 2, "F");
	doc.setDrawColor(229, 231, 235);
	doc.roundedRect(108, y, 88, 36, 2, 2, "D");

	doc.setFont("helvetica", "bold");
	doc.setFontSize(9);
	doc.setTextColor(46, 125, 50);
	doc.text("DELIVERY ADDRESS", 112, y + 6);

	doc.setFont("helvetica", "bold");
	doc.setFontSize(9);
	doc.setTextColor(31, 41, 55);
	const addrType = order.deliveryDetails.address?.details.type
		? ` (${order.deliveryDetails.address.details.type})`
		: "";
	doc.text(
		`${order.deliveryDetails.address?.location.houseBuilding || ""}${addrType}`,
		112,
		y + 12,
	);

	doc.setFont("helvetica", "normal");
	doc.setFontSize(8.5);
	doc.setTextColor(75, 85, 99);
	doc.text(
		`${order.deliveryDetails.address?.location.streetArea || ""}`,
		112,
		y + 17,
	);
	if (order.deliveryDetails.address?.location.landmark) {
		doc.text(
			`Landmark: ${order.deliveryDetails.address.location.landmark}`,
			112,
			y + 22,
		);
	} else {
		doc.text(
			`City: ${order.deliveryDetails.address?.location.city || "Nagpur"}`,
			112,
			y + 22,
		);
	}
	doc.text(
		`${order.deliveryDetails.address?.location.city || "Nagpur"} - ${order.deliveryDetails.address?.location.pincode || "440001"}`,
		112,
		y + 27,
	);

	// --- LOGISTICS & DELIVERY SCHEDULE BANNER ---
	y += 41;
	doc.setFillColor(240, 253, 244); // light green bg
	doc.roundedRect(14, y, 182, 16, 2, 2, "F");
	doc.setDrawColor(187, 247, 208);
	doc.roundedRect(14, y, 182, 16, 2, 2, "D");

	doc.setFont("helvetica", "bold");
	doc.setFontSize(8.5);
	doc.setTextColor(46, 125, 50);
	doc.text("DELIVERY SCHEDULE & HARVEST MODEL", 18, y + 5);

	doc.setFont("helvetica", "normal");
	doc.setFontSize(8);
	doc.setTextColor(22, 101, 52);
	doc.text(
		`Slot: ${order.deliveryDetails.deliverySlot || "MORNING RUSH (9:00 AM – 12:00 PM)"}`,
		18,
		y + 10,
	);
	doc.text(
		"ORDER BY 6:00 PM   -->   OVERNIGHT SORTING & QUALITY CHECK   -->   NEXT-MORNING DELIVERY (9:00 AM – 12:00 PM)",
		18,
		y + 14,
	);

	// --- ORDER ITEMS TABLE ---
	y += 21;

	const tableData = order.items.map((item, index) => {
		const unitPrice = item.product.pricing.price;
		const amount = unitPrice * item.quantity;
		return [
			(index + 1).toString(),
			item.product.name,
			// TODO
			// item.type === "box" ? "Health Box" : "Produce",
			item.quantity.toString(),
			`INR ${unitPrice}`,
			"INR 0",
			`INR ${amount}`,
		];
	});

	autoTable(doc, {
		startY: y,
		head: [
			[
				"#",
				"Item Description",
				"Type",
				"Qty",
				"Unit Price",
				"Discount",
				"Total Amount",
			],
		],
		body: tableData,
		theme: "grid",
		headStyles: {
			fillColor: [46, 125, 50],
			textColor: [255, 255, 255],
			fontStyle: "bold",
			fontSize: 8.5,
		},
		bodyStyles: {
			fontSize: 8.5,
			textColor: [31, 41, 55],
		},
		alternateRowStyles: {
			fillColor: [249, 250, 251],
		},
		columnStyles: {
			0: { cellWidth: 10, halign: "center" },
			1: { cellWidth: 70 },
			2: { cellWidth: 25 },
			3: { cellWidth: 15, halign: "center" },
			4: { cellWidth: 25, halign: "right" },
			5: { cellWidth: 20, halign: "right" },
			6: { cellWidth: 27, halign: "right" },
		},
		margin: { left: 14, right: 14 },
	});

	// Get final Y after table
	const finalY =
		(doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable
			.finalY + 8;

	// --- PAYMENT & PRICE SUMMARY BOX ---
	const summaryBoxWidth = 85;
	const summaryBoxX = 111;

	doc.setFillColor(249, 250, 251);
	doc.roundedRect(summaryBoxX, finalY, summaryBoxWidth, 42, 2, 2, "F");
	doc.setDrawColor(229, 231, 235);
	doc.roundedRect(summaryBoxX, finalY, summaryBoxWidth, 42, 2, 2, "D");

	let sy = finalY + 7;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(8.5);
	doc.setTextColor(75, 85, 99);

	// Subtotal
	doc.text("Subtotal:", summaryBoxX + 4, sy);
	doc.setFont("helvetica", "bold");
	doc.setTextColor(31, 41, 55);
	doc.text(
		`INR ${order.price.subTotal}`,
		summaryBoxX + summaryBoxWidth - 4,
		sy,
		{
			align: "right",
		},
	);

	// Coupon
	sy += 6;
	doc.setFont("helvetica", "normal");
	doc.setTextColor(75, 85, 99);
	doc.text("Coupon Applied:", summaryBoxX + 4, sy);
	doc.setFont("helvetica", "bold");
	if (order.price.couponCode && order.price.discount > 0) {
		doc.setTextColor(46, 125, 50);
		doc.text(
			`${order.price.couponCode} (-INR ${order.price.discount})`,
			summaryBoxX + summaryBoxWidth - 4,
			sy,
			{ align: "right" },
		);
	} else {
		doc.setTextColor(107, 114, 128);
		doc.text("—", summaryBoxX + summaryBoxWidth - 4, sy, {
			align: "right",
		});
	}

	// Delivery Fee
	sy += 6;
	doc.setFont("helvetica", "normal");
	doc.setTextColor(75, 85, 99);
	doc.text("Delivery Fee:", summaryBoxX + 4, sy);
	doc.setFont("helvetica", "bold");
	if (order.price.deliveryFee === 0) {
		doc.setTextColor(46, 125, 50);
		doc.text("FREE", summaryBoxX + summaryBoxWidth - 4, sy, {
			align: "right",
		});
	} else {
		doc.setTextColor(31, 41, 55);
		doc.text(
			`INR ${order.price.deliveryFee}`,
			summaryBoxX + summaryBoxWidth - 4,
			sy,
			{
				align: "right",
			},
		);
	}

	// Payment Method
	sy += 6;
	doc.setFont("helvetica", "normal");
	doc.setTextColor(75, 85, 99);
	doc.text("Payment Mode:", summaryBoxX + 4, sy);
	doc.setFont("helvetica", "bold");
	doc.setTextColor(31, 41, 55);
	doc.text(order.price.paymentMethod, summaryBoxX + summaryBoxWidth - 4, sy, {
		align: "right",
	});

	// Divider
	sy += 4;
	doc.setDrawColor(229, 231, 235);
	doc.line(summaryBoxX + 4, sy, summaryBoxX + summaryBoxWidth - 4, sy);

	// Grand Total
	sy += 7;
	doc.setFont("helvetica", "bold");
	doc.setFontSize(10.5);
	doc.setTextColor(46, 125, 50);
	doc.text("Grand Total:", summaryBoxX + 4, sy);
	doc.text(
		`INR ${order.price.totalAmount}`,
		summaryBoxX + summaryBoxWidth - 4,
		sy,
		{
			align: "right",
		},
	);

	// Payment Status Note on Left
	doc.setFont("helvetica", "bold");
	doc.setFontSize(8.5);
	doc.setTextColor(46, 125, 50);
	doc.text("PAYMENT STATUS: PAID", 14, finalY + 8);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(8);
	doc.setTextColor(107, 114, 128);
	doc.text("Thank you for choosing Upgrade Mandi.", 14, finalY + 14);
	doc.text("Your daily fresh harvest is packed with care.", 14, finalY + 19);

	// --- FOOTER SECTION ---
	const pageHeight = doc.internal.pageSize.getHeight();
	doc.setDrawColor(229, 231, 235);
	doc.line(14, pageHeight - 15, 196, pageHeight - 15);

	doc.setFont("helvetica", "bold");
	doc.setFontSize(8);
	doc.setTextColor(46, 125, 50);
	doc.text(
		"UPGRADE MANDI · Zero-Pesticide Fresh Produce · Direct Farm-to-Door",
		105,
		pageHeight - 10,
		{ align: "center" },
	);

	doc.setFont("helvetica", "normal");
	doc.setFontSize(7.5);
	doc.setTextColor(156, 163, 175);
	doc.text(
		"This is a computer-generated tax invoice. No signature required.",
		105,
		pageHeight - 6,
		{ align: "center" },
	);

	// Download PDF
	const filename = `UPGRADE-MANDI-Invoice-${rawId}.pdf`;
	doc.save(filename);

	return filename;
};
