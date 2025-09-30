import { expect, test } from '@playwright/test'

test("Update Booking API", async ({ request }) => {

    const response = await request.put("https://restful-booker.herokuapp.com/booking/1223", {
        data: {
            firstname: 'Vardhan',
            lastname: 'K',
            totalprice: 111,
            depositpaid: true,
            bookingdates: { checkin: '2025-01-01', checkout: '2026-01-01' },
            additionalneeds: 'Dinner'
        },
        headers:{
            'Authorization':"Basic YWRtaW46cGFzc3dvcmQxMjM=",
            'Content-Type':"application/json",
        }
    });

    const data = await response.json();
    console.log(data)

    console.log("BookingId is: " + data.bookingid);

    expect(data.firstname).toBe("Vardhan")
    expect(data.lastname).toBe("K")

    expect(response.status()).toBe(200)
    console.log(response.status())
})