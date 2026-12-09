const productBaseSchema = z.object({
  name: z
    .string({ required_error: "Product name is required" })
    .trim()
    .min(1, "Product name cannot be empty")
    .max(100, "Product name cannot exceed 100 characters"),

  description: z
    .string({ required_error: "Description is required" })
    .min(10, "Description must be at least 10 characters"),

  price: z
    .number({
      required_error: "Price is required",
      invalid_type_error: "Price must be a number",
    })
    .min(0, "Price cannot be negative"),

  category: z
    .string({ required_error: "Category is required" })
    .trim()
    .min(1, "Category cannot be empty"),

  brand: z.string().trim().optional(),

  images: z
    .array(imageSchema)
    .min(1, "At least one image is required")
    .optional(),
});

module.exports = productBaseSchema;
