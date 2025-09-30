import { expect, test } from '@playwright/test'

test("Create Booking API", async ({ request }) => {

    const response = await request.post("https://restful-booker.herokuapp.com/booking", {
        data: {
            firstname: 'Vardhan',
            lastname: 'Testing',
            totalprice: 111,
            depositpaid: true,
            bookingdates: { checkin: '2025-01-01', checkout: '2026-01-01' },
            additionalneeds: 'Dinner'
        }
    });

    const data = await response.json();
    console.log(data)

    console.log("BookingId is: " + data.bookingid);

    expect(data.booking.firstname).toBe("Vardhan")
    expect(data.booking.lastname).toBe("Testing")

    expect(response.status()).toBe(200)
    console.log(response.status())
})