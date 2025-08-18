import express from "express"
import Controller from "../Controller/Controller.js"

const Route = express.Router()

Route.post("/BookAppointment",Controller.AppointmentMail)

export default Route