
import { test } from "@playwright/test";
import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CSV file path
const csvPath = path.resolve(
    __dirname,
    "..",
    "test-data",
    "testdata.csv"
);

// Read CSV
const records = parse(fs.readFileSync(csvPath, "utf-8"), {
    columns: true,
    skip_empty_lines: true,
    trim: true
});

records.forEach((record)=>{
test("Get data from CSV" + record.Id, async ({ page }) => {

   // console.log(records);

    await page.goto("https://demoqa.com/automation-practice-form")
    await page.getByPlaceholder('First Name').fill("TestName")
    await page.getByPlaceholder('Last Name').fill("TestName2")

    

})

})
