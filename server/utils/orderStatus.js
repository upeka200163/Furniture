const NEXT_STATUSES = Object.freeze({
  Pending: ['Processing', 'Cancelled'],
  Processing: ['Shipped', 'Cancelled'],
  Shipped: ['Delivered'],
  Delivered: [],
  Cancelled: [],
})

export function getOrderStatusTransition(order, nextStatus) {
  if (typeof nextStatus !== 'string' || !Object.hasOwn(NEXT_STATUSES, nextStatus)) {
    return { error: 'Invalid order status.', status: 400 }
  }
  if (order.status === nextStatus) return { status: nextStatus, restock: false }
  if (!NEXT_STATUSES[order.status]?.includes(nextStatus)) {
    return {
      error: `Order cannot move from ${order.status} to ${nextStatus}.`,
      status: 409,
    }
  }
  if (
    nextStatus === 'Processing' &&
    order.paymentMethod === 'PayHere' &&
    order.paymentStatus !== 'Paid'
  ) {
    return {
      error: 'PayHere payment must be confirmed before processing this order.',
      status: 409,
    }
  }
  if (
    nextStatus === 'Cancelled' &&
    order.paymentMethod === 'PayHere' &&
    order.paymentStatus === 'Pending'
  ) {
    return {
      error: 'This PayHere payment is still pending. Wait for PayHere confirmation before cancelling.',
      status: 409,
    }
  }
  if (
    nextStatus === 'Cancelled' &&
    order.paymentStatus === 'Paid'
  ) {
    return {
      error: 'Paid orders cannot be cancelled automatically. Process the refund through PayHere first.',
      status: 409,
    }
  }
  return {
    status: nextStatus,
    restock:
      nextStatus === 'Cancelled' &&
      !(order.paymentMethod === 'PayHere' && order.paymentStatus === 'Failed'),
  }
}
