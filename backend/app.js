// start your backend for the project with this file
const express = require ('express');
const app = express();

const port = 8080;  


const cors = require('cors');
app.use(cors());

const fs = require('fs'); 
const path = require('path'); 

const pathFront = express.static(path.join(__dirname, '../frontend'));

app.use(pathFront); 

app.use(express.urlencoded({extended: true}));

app.get('/booking-result', (req, res) => {
    const outcomes = {
        confirmed: {
            title: 'Booking confirmed',
            message: 'Your room booking was saved.'
        },
        declined: {
            title: 'Booking declined',
            message: 'The room is already booked or the selected room is invalid.'
        },
        error: {
            title: 'Booking could not be saved',
            message: 'A server error prevented the booking from being saved. Please try again later.'
        }
    };
    const outcome = outcomes[req.query.result] 

    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${outcome.title}</title>
</head>
<body>
    <main>
        <h1>${outcome.title}</h1>
        <p>${outcome.message}</p>
        <a href="/roombooking.html">Return to room booking</a>
    </main>
</body>
</html>`);
});

app.post('/bookings', async (req, res) => {
    const { room } = req.body;
    const validRooms = ['Room 1', 'Room 2', 'Room 3', 'Room 4', 'Room 5'];

    if (!validRooms.includes(room)) {
        return res.redirect(303, '/booking-result?result=declined');
    }

    try {
        const bookingsPath = path.join(__dirname, 'bookings.json');
        const bookings = JSON.parse(await fs.promises.readFile(bookingsPath, 'utf8'));
        let roomIsBooked = false;

        for (const booking of bookings) {
            if (booking.room === room) {
                roomIsBooked = true;
                break;
            }
        }

        if (roomIsBooked) {
            return res.redirect(303, '/booking-result?result=declined');
        }
        bookings.push({
            room,
        });

        await fs.promises.writeFile(bookingsPath, JSON.stringify(bookings));
        res.redirect(303, '/booking-result?result=confirmed');
    } catch (error) {
        console.error('Could not save booking:', error);
        res.redirect(303, '/booking-result?result=error');
    }
});

app.listen(port, ()=>{
    console.log(`Server running at http://localhost:${port}`);
});