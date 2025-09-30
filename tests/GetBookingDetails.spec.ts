import {expect, test} from '@playwright/test'

test("Get Booking API",async({request})=>{

    const response = await request.get("https://restful-booker.herokuapp.com/booking/1223");

    const data = await response.json();
    console.log(data)

    expect(response.status()).toBe(200)
    console.log(response.status())

    expect(data.firstname).toBe("Vardhan")
    expect(data.lastname).toBe("K")

    expect(data.bookingdates).toHaveProperty('checkin')
    expect(data.bookingdates.checkin).toBe("2025-01-01")

    
})