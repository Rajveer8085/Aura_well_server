import nodemailer from "nodemailer"
import 'dotenv/config';

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL,
        pass: process.env.PASSWORD
    }
})

class Controller {
    static async AppointmentMail(req, res) {
        try {
            const { name, email, type, phone } = req.body

            await transporter.sendMail({
                from: `"Aura Well Therapy Center" <${process.env.GMAIL}>`,
                to: process.env.GMAIL,
                subject: 'New Appointment Inquiry!',
                text: `
        A user submitted details on your spa site:
        Type: ${type}
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
      `
            });

            // sending thankyou mail to customer
            await transporter.sendMail({
                from:`"Aura Well Therapy Center" <${process.env.GMAIL}>`,
                to:email,
                subject:"Thank You For Contacting Us",
                text:`Hi ${name},

Thank you for reaching out to Aura Well Therapy Center.
We have received your ${type} and will get back to you soon.

Regards,
Aura Well Team`
            }) 

            res.json({ success: true, message: "Saved & Emails sent!" });
        } catch (error) {
            console.log(error)
        }
    }
}

export default Controller