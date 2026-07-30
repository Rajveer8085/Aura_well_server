import "dotenv/config";

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

const sendBrevoEmail = async ({
    to,
    toName,
    subject,
    textContent,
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
        textContent,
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
            `Brevo email error (${response.status}): ${
                result?.message || JSON.stringify(result)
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

            const receiverEmail =
                process.env.APPOINTMENT_RECEIVER_EMAIL;

            if (!receiverEmail) {
                throw new Error(
                    "APPOINTMENT_RECEIVER_EMAIL is missing."
                );
            }

            // Send notification email to Aura Well Therapy Center
            const adminEmailPromise = sendBrevoEmail({
                to: receiverEmail,
                toName: "Aura Well Therapy Center",
                subject: "New Appointment Inquiry!",
                textContent: `
A user submitted details on your spa website.

Appointment Type: ${type}
Name: ${name}
Email: ${email}
Phone: ${phone}
                `.trim(),

                // Clicking Reply will reply directly to the customer
                replyTo: {
                    email,
                    name,
                },
            });

            // Send thank-you email to customer
            const customerEmailPromise = sendBrevoEmail({
                to: email,
                toName: name,
                subject: "Thank You for Contacting Us",
                textContent: `
Hi ${name},

Thank you for reaching out to Aura Well Therapy Center.

We have received your ${type} request and will get back to you soon.

Regards,
Aura Well Therapy Center
                `.trim(),

                replyTo: {
                    email: receiverEmail,
                    name: "Aura Well Therapy Center",
                },
            });

            // Send both emails together
            await Promise.all([
                adminEmailPromise,
                customerEmailPromise,
            ]);

            return res.status(200).json({
                success: true,
                message: "Appointment request received and emails sent.",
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