import { expect, test } from '@playwright/test'

test.describe('Booking', () => {

    let bookingId;

    test("TestCase 1", async ({ request }) => {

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
        bookingId = data.bookingid;

        expect(data.booking.firstname).toBe("Vardhan")
        expect(data.booking.lastname).toBe("Testing")

        expect(response.status()).toBe(200)
        console.log(response.status())
    })

    test("TestCase 2", async ({ request }) => {

        console.log(bookingId)
        const response = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`);
        console.log(bookingId)

        await expect(response.ok()).toBeTruthy();

        const data = await response.json();
        console.log(data)

        expect(response.status()).toBe(200)
        console.log(response.status())

        expect(data.firstname).toBe("Vardhan")
        expect(data.lastname).toBe("Testing")

        expect(data.bookingdates).toHaveProperty('checkin')
        expect(data.bookingdates.checkin).toBe("2025-01-01")


    })
})