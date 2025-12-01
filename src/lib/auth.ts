import { betterAuth } from "better-auth";
import { createPool } from "mysql2/promise";

export const auth = betterAuth({
  emailAndPassword: { 
    enabled: true, 
  }, 
  database: createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "better_admin",
    timezone: "Z", // Important to ensure consistent timezone values
  }),
});