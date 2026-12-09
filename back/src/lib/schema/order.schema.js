const z = require("zod");

const orderSchema = z.object({
    orderItems:z.array(),
    totalPrice:z.number()
})