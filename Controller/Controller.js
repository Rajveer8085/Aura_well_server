import "dotenv/config";

import {
    adminAppointmentTemplate,
    customerThankYouTemplate,
} from "../template/appointmentEmailTemplates.js";

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

const sendBrevoEmail = async ({
    to,
    toName,
    subject,
    htmlContent,
    replyTo,
}) => {
    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL;

    if (!apiKey) {
        throw new Error("BREVO_API_KEY is missing.");
    }

    if (!senderEmail) {
        throw new Error("BREVO_SENDER_EMAIL is missing.");
    }

    const emailData = {
        sender: {
            name: "Aura Well Therapy Center",
            email: senderEmail,
        },

        to: [
            {
                email: to,
                name: toName,
            },
        ],

        subject,
        htmlContent,
    };

    if (replyTo) {
        emailData.replyTo = replyTo;
    }

    const response = await fetch(BREVO_API_URL, {
        method: "POST",

        headers: {
            accept: "application/json",
            "content-type": "application/json",
            "api-key": apiKey,
        },

        body: JSON.stringify(emailData),
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(
            `Brevo error (${response.status}): ${
                result?.message || "Unable to send email"
            }`
        );
    }

    return result;
};

class Controller {
    static async AppointmentMail(req, res) {
        try {
            const { name, email, type, phone } = req.body;

            if (!name || !email || !type || !phone) {
                return res.status(400).json({
                    success: false,
                    message: "Name, email, type and phone are required.",
                });
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide a valid email address.",
                });
            }

            const receiverEmail =
                process.env.APPOINTMENT_RECEIVER_EMAIL;

            if (!receiverEmail) {
                throw new Error(
                    "APPOINTMENT_RECEIVER_EMAIL is missing."
                );
            }

            // Send appointment details to Aura Well admin
            const adminEmailPromise = sendBrevoEmail({
                to: receiverEmail,
                toName: "Aura Well Therapy Center",
                subject: `New Appointment Inquiry - ${name}`,

                htmlContent: adminAppointmentTemplate({
                    name,
                    email,
                    type,
                    phone,
                }),

                replyTo: {
                    email,
                    name,
                },
            });

            // Send thank-you email to customer
            const customerEmailPromise = sendBrevoEmail({
                to: email,
                toName: name,
                subject: "We Received Your Request | Aura Well",

                htmlContent: customerThankYouTemplate({
                    name,
                    type,
                }),

                replyTo: {
                    email: receiverEmail,
                    name: "Aura Well Therapy Center",
                },
            });

            await Promise.all([
                adminEmailPromise,
                customerEmailPromise,
            ]);

            return res.status(200).json({
                success: true,
                message:
                    "Appointment request received and emails sent successfully.",
            });
        } catch (error) {
            console.error("Appointment email error:", error);

            return res.status(500).json({
                success: false,
                message: "Unable to send appointment emails.",
            });
        }
    }
}

export default Controller;