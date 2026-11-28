import{test, expect} from "@playwright/test"

//test.setTimeOut: Changes the time out for the currently running test,ero means no timeout
test("Pratice Test 1", async({page})=>{
   
    console.log("Started Pratice Test 1")
    console.log("Ending Practice Test 1")
})

test("Pratice Test 2", async({page})=>{
    console.log("Started Pratice Test 2")
    console.log("Ending Practice Test 2")
})

test("Pratice Test 3", async({page})=>{
    console.log("Started Pratice Test 3")
    console.log("Ending Practice Test 3")
})

test("Pratice Test 4", async({page})=>{
    test.setTimeout(12000)
    console.log("Started Pratice Test 4")
    console.log("Ending Practice Test 4")
})

test("Pratice Test 5", async({page})=>{
    console.log("Started Pratice Test 5")
    console.log("Ending Practice Test 5")
})

test("Pratice Test 6", async({page})=>{
    console.log("Started Pratice Test 6")
    console.log("Ending Practice Test 6")
})


