const mongoose = require("mongoose")
const Event = require("./models/event.models")
require("dotenv").config()
const express = require("express")
const cors = require("cors")
const { initializeDatabase } = require("./db/db.connect")

const app = express()

app.use(cors())
app.use(express.json())

initializeDatabase()

async function createNewEvent (newEvent) {
    try {
        const event = new Event(newEvent)
        const saveEvent = await event.save()
        return saveEvent
    } catch (error) {
        throw error
    }
}

//createNewEvent (newEvent)

app.post("/event/newEvent", async (req, res) => {
    try {
        const savedEvent = await createNewEvent(req.body)
        res.status(200).json({ message: "Event added succesfully.", savedEvent})
        // if(!savedEvent.topic || ){

        // }
    } catch (error) {
        res.status(500).json({ error: "Failed to add new event details." })
    }
})

async function readAllEvents() {
    try {
        const event = await Event.find()
        return event
    } catch (error) {
        throw error
    }
}

app.get("/events/allEvents", async (req, res) => {
    try {
        const allEvent = await readAllEvents()
        if(allEvent) {
            res.status(200).json( allEvent )  
        } else {
            res.status(404).json({ error: "Events not found." })
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to get Event."})
    }
})

async function updateEventDate (eventId, dataToUpdate) {
    try {
        const updatedEvent = await Event.findByIdAndUpdate(eventId, {eventDate: dataToUpdate}, {new: true})
        return updatedEvent
    } catch (error) {
        throw error
    }
}

app.post("/events/updateEvent/:eventId", async (req, res) => {
    try {
        const updatedEvent = await updateEventDate(req.params.eventId, req.body.eventDate)
        if(updatedEvent){
            res.status(200).json({ message: "Event details updated successfully.", updatedEvent: updatedEvent})
        } else {
            res.status(404).json({ error: "Event not found."})
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to update event details."})
    }
})

async function updateAllEventDetails (eventId, dataToUpdate) {
    try {
        const updatedEvent = await Event.findByIdAndUpdate(eventId, dataToUpdate, {new: true})
        return updatedEvent
    } catch (error) {
        throw error
    }
}

app.post("/events/updateAllEventDetails/:eventId", async (req, res) => {
    try {
        const updatedEvent = await updateAllEventDetails(req.params.eventId, req.body)
        if(updatedEvent){
            res.status(200).json({ message: "Event details updated successfully.", updatedEvent: updatedEvent})
        } else {
            res.status(404).json({ error: "Event not found."})
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to update event details."})
    }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`)
})