import "dotenv/config";

console.log("Current folder:", process.cwd());
console.log("API key loaded:", Boolean(process.env.TESTER_API_KEY));