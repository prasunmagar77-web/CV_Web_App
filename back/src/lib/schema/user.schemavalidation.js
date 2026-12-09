const z = require("zod");

const user = z.object({
  username: z
    .string()
    .trim()
    .min(3, "username must be at least 3 characters")
    .max(20, "username must be at most 20 characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "username can only contain letters, numbers, and underscores",
    ),
  email: z.string().trim().toLowerCase().email("please enter a valid email"),
  password: z.string().min(8, "password must be at least 8 characters"),
  role: z.enum(["user", "admin"]).optional(),
});

module.exports = user;
