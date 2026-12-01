
const calculateInvoice = ({
  items,
  discountPercentage = 0,
  taxPercentage = 0,
}) => {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Invoice must contain at least one item.");
  }

  if (
    !Number.isFinite(discountPercentage) ||
    discountPercentage < 0 ||
    discountPercentage > 100
  ) {
    throw new Error("Discount must be between 0 and 100.");
  }

  if (
    !Number.isFinite(taxPercentage) ||
    taxPercentage < 0 ||
    taxPercentage > 100
  ) {
    throw new Error("Tax must be between 0 and 100.");
  }

  let subtotal = 0;

  for (const item of items) {
    if (
      !item ||
      !Number.isFinite(item.quantity) ||
      !Number.isFinite(item.unitPrice) ||
      item.quantity <= 0 ||
      item.unitPrice < 0
    ) {
      throw new Error("Each item must have a valid quantity and unit price.");
    }

    subtotal += item.quantity * item.unitPrice;
  }

  const discount = Number(
    (subtotal * discountPercentage / 100).toFixed(2)
  );

  const taxableAmount = subtotal - discount;

  const tax = Number(
    (taxableAmount * taxPercentage / 100).toFixed(2)
  );

  const total = Number(
    (taxableAmount + tax).toFixed(2)
  );

  return {
    subtotal: Number(subtotal.toFixed(2)),
    discountPercentage,
    discount,
    taxableAmount: Number(taxableAmount.toFixed(2)),
    taxPercentage,
    tax,
    total,
    currency: "INR",
  };
};

module.exports = calculateInvoice;
