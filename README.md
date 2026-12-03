# UH Sugar Land Student Center Web App

## Project structure

```text
project-folder/
├── frontend/
    ├── faq.html
│   ├── index.html  (Homepage)
    ├── reference.html
    ├── roombooking.html
│   └── style.css
    ├── UHCampus.jpeg
    ├── UHLogo.png
├── backend/
│   └── app.js
    ├── bookings.json
    ├── package.json
└── README.md
```

## Instructions
In VS code, open a terminal in the project root (the folder containing both `frontend` and `backend`) and run:

```
npm init -y
npm install express path
node backend/app.js

```
Open http://localhost:8080  in a browser and test the interactive web app.

## Project Summary

- The frontend folder contains the HTML pages, CSS file, UH logo, and campus image.
- The frontend/roombooking.html page contains a form where users can enter a name and select a room.
- The backend/app.js file uses Express to serve the website and process room bookings with POST and GET requests
- The backend/bookings.json file stores rooms that have already been booked.

## How Booking Works

The booking form sends the selected room to the server. The server checks whether the room is valid and whether it is already in bookings.json. It then shows a confirmed, declined, or error result page.

## Pages

- index.html -  Homepage
- faq.html: FAQ page
- references.html: References page
- roombooking.html: Room booking page
