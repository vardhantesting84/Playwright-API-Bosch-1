import {expect, test} from '@playwright/test'

test("Get All Bookings API",async({request})=>{

    const response = await request.get("https://restful-booker.herokuapp.com/booking");

    const bookings = await response.json();
    //console.log(bookings)

    const bookingCount = bookings.length;
    console.log("Length: " + bookingCount)

    expect(response.status()).toBe(200)
    console.log(response.status())
})