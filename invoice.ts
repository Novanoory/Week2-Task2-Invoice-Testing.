
interface Item {
    price: number;
    quantity: number;
}

interface InvoiceResult {
    subtotal: number;
    discountAmount: number;
    taxAmount: number;
    total: number;
}

export function calculateInvoice(
    items: Item[],
    discount: number,
    tax: number
): InvoiceResult {

    // Validate items array
    if (!Array.isArray(items)) {
        throw new Error("Items must be an array");
    }

    // Validate discount
    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
        throw new Error("Discount must be between 0 and 100");
    }

    // Validate tax
    if (!Number.isFinite(tax) || tax < 0) {
        throw new Error("Tax cannot be negative");
    }

    let subtotal = 0;

    // Calculate subtotal
    for (let item of items) {

        // Validate item
        if (!item || typeof item !== "object") {
            throw new Error("Invalid item");
        }

        // Validate price
        if (!Number.isFinite(item.price) || item.price < 0) {
            throw new Error("Price cannot be negative or invalid");
        }

        // Validate quantity
        if (!Number.isFinite(item.quantity) || item.quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }

        const itemTotal = item.price * item.quantity;

        if (!Number.isFinite(itemTotal)) {
            throw new Error("Item total is too large");
        }

        subtotal += itemTotal;

        if (!Number.isFinite(subtotal)) {
            throw new Error("Subtotal is too large");
        }
    }

    // Calculate discount
    const discountAmount = subtotal * discount / 100;

    // Calculate amount after discount
    const afterDiscount = subtotal - discountAmount;

    // Calculate tax
    const taxAmount = afterDiscount * tax / 100;

    // Calculate final total
    const total = afterDiscount + taxAmount;

    // Check calculation results
    if (!Number.isFinite(total)) {
        throw new Error("Invoice total is too large");
    }

    return {
        subtotal,
        discountAmount,
        taxAmount,
        total
    };
}
