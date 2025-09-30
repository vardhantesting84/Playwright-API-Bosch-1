import { expect, test } from '@playwright/test'

test("Delete Booking API", async ({ request }) => {

    const response = await request.delete("https://restful-booker.herokuapp.com/booking/2540", {
        headers:{
            'Authorization':"Basic YWRtaW46cGFzc3dvcmQxMjM=",
            'Accept':"application/json",
        }
    });

    expect(response.status()).toBe(201)
    console.log(response.status())

    const responseBody = await response.text()
    console.log(responseBody)
})