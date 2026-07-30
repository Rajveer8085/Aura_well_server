const escapeHtml = (value = "") => {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
};

/**
 * Customer thank-you email
 */
export const customerThankYouTemplate = ({ name, type }) => {
    const safeName = escapeHtml(name);
    const safeType = escapeHtml(type);

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <style>
        @media only screen and (max-width: 620px) {
            .email-container {
                width: 100% !important;
            }

            .email-padding {
                padding-left: 22px !important;
                padding-right: 22px !important;
            }

            .heading {
                font-size: 29px !important;
                line-height: 38px !important;
            }

            .mobile-button {
                display: block !important;
                width: auto !important;
                text-align: center !important;
            }
        }
    </style>
</head>

<body
    style="
        margin: 0;
        padding: 0;
        background-color: #f3eee5;
        font-family: Arial, Helvetica, sans-serif;
        color: #27302b;
    "
>
    <!-- Hidden inbox preview text -->
    <div
        style="
            display: none;
            max-height: 0;
            overflow: hidden;
            opacity: 0;
            color: transparent;
        "
    >
        We have received your request at Aura Well Therapy Center.
    </div>

    <table
        role="presentation"
        width="100%"
        cellspacing="0"
        cellpadding="0"
        border="0"
        style="background-color: #f3eee5;"
    >
        <tr>
            <td align="center" style="padding: 38px 14px;">
                <table
                    role="presentation"
                    class="email-container"
                    width="600"
                    cellspacing="0"
                    cellpadding="0"
                    border="0"
                    style="
                        width: 600px;
                        max-width: 600px;
                        background-color: #fffdf9;
                        border-radius: 22px;
                        overflow: hidden;
                        box-shadow: 0 14px 45px rgba(32, 45, 37, 0.10);
                    "
                >
                    <!-- Header -->
                    <tr>
                        <td
                            align="center"
                            style="
                                padding: 34px 30px;
                                background-color: #1d2b24;
                                border-bottom: 3px solid #b9975b;
                            "
                        >
                            <table
                                role="presentation"
                                cellspacing="0"
                                cellpadding="0"
                                border="0"
                            >
                                <tr>
                                    <td align="center">
                                        <div
                                            style="
                                                width: 54px;
                                                height: 54px;
                                                line-height: 54px;
                                                border: 1px solid #d7bb82;
                                                border-radius: 50%;
                                                color: #d7bb82;
                                                font-family: Georgia, serif;
                                                font-size: 27px;
                                                font-weight: bold;
                                                text-align: center;
                                            "
                                        >
                                            A
                                        </div>
                                    </td>
                                </tr>

                                <tr>
                                    <td
                                        align="center"
                                        style="
                                            padding-top: 13px;
                                            color: #fffaf0;
                                            font-family: Georgia, 'Times New Roman', serif;
                                            font-size: 25px;
                                            letter-spacing: 4px;
                                        "
                                    >
                                        AURA WELL
                                    </td>
                                </tr>

                                <tr>
                                    <td
                                        align="center"
                                        style="
                                            padding-top: 6px;
                                            color: #d7bb82;
                                            font-size: 10px;
                                            font-weight: bold;
                                            letter-spacing: 3px;
                                        "
                                    >
                                        THERAPY CENTER
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Main content -->
                    <tr>
                        <td
                            class="email-padding"
                            style="padding: 48px 46px 24px;"
                        >
                            <div
                                style="
                                    display: inline-block;
                                    padding: 8px 14px;
                                    background-color: #f2eadb;
                                    border-radius: 30px;
                                    color: #8a6b37;
                                    font-size: 11px;
                                    font-weight: bold;
                                    letter-spacing: 1.5px;
                                "
                            >
                                REQUEST RECEIVED
                            </div>

                            <h1
                                class="heading"
                                style="
                                    margin: 20px 0 14px;
                                    color: #1d2b24;
                                    font-family: Georgia, 'Times New Roman', serif;
                                    font-size: 36px;
                                    font-weight: normal;
                                    line-height: 45px;
                                "
                            >
                                Your moment of wellness begins here.
                            </h1>

                            <p
                                style="
                                    margin: 0;
                                    color: #5f6862;
                                    font-size: 16px;
                                    line-height: 27px;
                                "
                            >
                                Hi ${safeName},
                            </p>

                            <p
                                style="
                                    margin: 14px 0 0;
                                    color: #5f6862;
                                    font-size: 16px;
                                    line-height: 27px;
                                "
                            >
                                Thank you for reaching out to
                                <strong style="color: #1d2b24;">
                                    Aura Well Therapy Center
                                </strong>.
                                We have successfully received your request.
                                Our team will contact you shortly.
                            </p>
                        </td>
                    </tr>

                    <!-- Appointment information -->
                    <tr>
                        <td
                            class="email-padding"
                            style="padding: 8px 46px 34px;"
                        >
                            <table
                                role="presentation"
                                width="100%"
                                cellspacing="0"
                                cellpadding="0"
                                border="0"
                                style="
                                    background-color: #f7f2e9;
                                    border: 1px solid #e9ddc8;
                                    border-radius: 16px;
                                "
                            >
                                <tr>
                                    <td style="padding: 22px 24px;">
                                        <div
                                            style="
                                                margin-bottom: 8px;
                                                color: #987844;
                                                font-size: 10px;
                                                font-weight: bold;
                                                letter-spacing: 1.5px;
                                            "
                                        >
                                            YOUR REQUEST
                                        </div>

                                        <div
                                            style="
                                                color: #1d2b24;
                                                font-family: Georgia, serif;
                                                font-size: 21px;
                                                line-height: 30px;
                                            "
                                        >
                                            ${safeType}
                                        </div>

                                        <div
                                            style="
                                                margin-top: 8px;
                                                color: #6f7772;
                                                font-size: 13px;
                                                line-height: 21px;
                                            "
                                        >
                                            Our team will confirm the suitable
                                            time and further details with you.
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Button -->
                    <tr>
                        <td
                            class="email-padding"
                            align="center"
                            style="padding: 0 46px 42px;"
                        >
                            <a
                                href="https://aura-well.onrender.com"
                                class="mobile-button"
                                style="
                                    display: inline-block;
                                    padding: 15px 27px;
                                    background-color: #1d2b24;
                                    border: 1px solid #1d2b24;
                                    border-radius: 50px;
                                    color: #ffffff;
                                    font-size: 14px;
                                    font-weight: bold;
                                    letter-spacing: 0.4px;
                                    text-decoration: none;
                                "
                            >
                                Explore Aura Well
                            </a>
                        </td>
                    </tr>

                    <!-- Wellness message -->
                    <tr>
                        <td
                            class="email-padding"
                            style="
                                padding: 30px 46px;
                                background-color: #eee4d4;
                                border-top: 1px solid #e4d5bc;
                            "
                        >
                            <p
                                style="
                                    margin: 0;
                                    color: #455049;
                                    font-family: Georgia, serif;
                                    font-size: 18px;
                                    font-style: italic;
                                    line-height: 29px;
                                    text-align: center;
                                "
                            >
                                “Relax your body, calm your mind and give
                                yourself the care you deserve.”
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td
                            align="center"
                            style="
                                padding: 31px 30px;
                                background-color: #1d2b24;
                            "
                        >
                            <p
                                style="
                                    margin: 0;
                                    color: #fffaf0;
                                    font-size: 14px;
                                    font-weight: bold;
                                "
                            >
                                Aura Well Therapy Center
                            </p>

                            <p
                                style="
                                    margin: 9px 0 0;
                                    color: #c9c8bf;
                                    font-size: 12px;
                                    line-height: 21px;
                                "
                            >
                                Opposite Upnagariya Bus Stand,<br />
                                Vishwakarma Nagar, Dewas
                            </p>

                            <p
                                style="
                                    margin: 9px 0 0;
                                    color: #d7bb82;
                                    font-size: 12px;
                                "
                            >
                                +91 78289 43088
                            </p>

                            <p
                                style="
                                    margin: 18px 0 0;
                                    color: #879089;
                                    font-size: 10px;
                                    line-height: 17px;
                                "
                            >
                                This is an automated confirmation email.
                                You may reply directly if you need assistance.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
    `;
};

/**
 * Admin appointment-notification email
 */
export const adminAppointmentTemplate = ({
    name,
    email,
    phone,
    type,
}) => {
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeType = escapeHtml(type);

    const phoneLink = String(phone).replace(/[^\d+]/g, "");

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <style>
        @media only screen and (max-width: 620px) {
            .email-container {
                width: 100% !important;
            }

            .email-padding {
                padding-left: 22px !important;
                padding-right: 22px !important;
            }

            .heading {
                font-size: 28px !important;
                line-height: 37px !important;
            }

            .action-button {
                display: block !important;
                margin: 10px 0 !important;
            }
        }
    </style>
</head>

<body
    style="
        margin: 0;
        padding: 0;
        background-color: #f3eee5;
        font-family: Arial, Helvetica, sans-serif;
        color: #27302b;
    "
>
    <div
        style="
            display: none;
            max-height: 0;
            overflow: hidden;
            opacity: 0;
            color: transparent;
        "
    >
        New appointment inquiry received from ${safeName}.
    </div>

    <table
        role="presentation"
        width="100%"
        cellspacing="0"
        cellpadding="0"
        border="0"
        style="background-color: #f3eee5;"
    >
        <tr>
            <td align="center" style="padding: 38px 14px;">
                <table
                    role="presentation"
                    class="email-container"
                    width="600"
                    cellspacing="0"
                    cellpadding="0"
                    border="0"
                    style="
                        width: 600px;
                        max-width: 600px;
                        background-color: #fffdf9;
                        border-radius: 22px;
                        overflow: hidden;
                        box-shadow: 0 14px 45px rgba(32, 45, 37, 0.10);
                    "
                >
                    <!-- Header -->
                    <tr>
                        <td
                            class="email-padding"
                            style="
                                padding: 34px 42px;
                                background-color: #1d2b24;
                                border-bottom: 3px solid #b9975b;
                            "
                        >
                            <table
                                role="presentation"
                                width="100%"
                                cellspacing="0"
                                cellpadding="0"
                                border="0"
                            >
                                <tr>
                                    <td>
                                        <div
                                            style="
                                                color: #fffaf0;
                                                font-family: Georgia, serif;
                                                font-size: 23px;
                                                letter-spacing: 3px;
                                            "
                                        >
                                            AURA WELL
                                        </div>

                                        <div
                                            style="
                                                margin-top: 6px;
                                                color: #d7bb82;
                                                font-size: 9px;
                                                font-weight: bold;
                                                letter-spacing: 2.3px;
                                            "
                                        >
                                            THERAPY CENTER
                                        </div>
                                    </td>

                                    <td align="right">
                                        <span
                                            style="
                                                display: inline-block;
                                                padding: 8px 13px;
                                                background-color: #34483d;
                                                border: 1px solid #50675a;
                                                border-radius: 30px;
                                                color: #e9d4aa;
                                                font-size: 10px;
                                                font-weight: bold;
                                                letter-spacing: 1px;
                                            "
                                        >
                                            NEW INQUIRY
                                        </span>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Introduction -->
                    <tr>
                        <td
                            class="email-padding"
                            style="padding: 43px 42px 22px;"
                        >
                            <div
                                style="
                                    color: #987844;
                                    font-size: 11px;
                                    font-weight: bold;
                                    letter-spacing: 1.4px;
                                "
                            >
                                APPOINTMENT REQUEST
                            </div>

                            <h1
                                class="heading"
                                style="
                                    margin: 13px 0 12px;
                                    color: #1d2b24;
                                    font-family: Georgia, serif;
                                    font-size: 34px;
                                    font-weight: normal;
                                    line-height: 43px;
                                "
                            >
                                A new wellness inquiry has arrived.
                            </h1>

                            <p
                                style="
                                    margin: 0;
                                    color: #667069;
                                    font-size: 15px;
                                    line-height: 25px;
                                "
                            >
                                A customer submitted an inquiry through the
                                Aura Well website. Contact them to confirm
                                their appointment.
                            </p>
                        </td>
                    </tr>

                    <!-- Customer details -->
                    <tr>
                        <td
                            class="email-padding"
                            style="padding: 10px 42px 30px;"
                        >
                            <table
                                role="presentation"
                                width="100%"
                                cellspacing="0"
                                cellpadding="0"
                                border="0"
                                style="
                                    background-color: #f7f2e9;
                                    border: 1px solid #e8dcc6;
                                    border-radius: 16px;
                                    overflow: hidden;
                                "
                            >
                                <tr>
                                    <td
                                        style="
                                            width: 34%;
                                            padding: 17px 20px;
                                            border-bottom: 1px solid #e5dac7;
                                            color: #8a7551;
                                            font-size: 12px;
                                            font-weight: bold;
                                            letter-spacing: 0.5px;
                                        "
                                    >
                                        CUSTOMER
                                    </td>

                                    <td
                                        style="
                                            padding: 17px 20px;
                                            border-bottom: 1px solid #e5dac7;
                                            color: #1d2b24;
                                            font-size: 15px;
                                            font-weight: bold;
                                        "
                                    >
                                        ${safeName}
                                    </td>
                                </tr>

                                <tr>
                                    <td
                                        style="
                                            padding: 17px 20px;
                                            border-bottom: 1px solid #e5dac7;
                                            color: #8a7551;
                                            font-size: 12px;
                                            font-weight: bold;
                                            letter-spacing: 0.5px;
                                        "
                                    >
                                        REQUEST
                                    </td>

                                    <td
                                        style="
                                            padding: 17px 20px;
                                            border-bottom: 1px solid #e5dac7;
                                            color: #1d2b24;
                                            font-size: 15px;
                                        "
                                    >
                                        ${safeType}
                                    </td>
                                </tr>

                                <tr>
                                    <td
                                        style="
                                            padding: 17px 20px;
                                            border-bottom: 1px solid #e5dac7;
                                            color: #8a7551;
                                            font-size: 12px;
                                            font-weight: bold;
                                            letter-spacing: 0.5px;
                                        "
                                    >
                                        EMAIL
                                    </td>

                                    <td
                                        style="
                                            padding: 17px 20px;
                                            border-bottom: 1px solid #e5dac7;
                                            color: #1d2b24;
                                            font-size: 15px;
                                        "
                                    >
                                        <a
                                            href="mailto:${safeEmail}"
                                            style="
                                                color: #1d2b24;
                                                text-decoration: none;
                                            "
                                        >
                                            ${safeEmail}
                                        </a>
                                    </td>
                                </tr>

                                <tr>
                                    <td
                                        style="
                                            padding: 17px 20px;
                                            color: #8a7551;
                                            font-size: 12px;
                                            font-weight: bold;
                                            letter-spacing: 0.5px;
                                        "
                                    >
                                        PHONE
                                    </td>

                                    <td
                                        style="
                                            padding: 17px 20px;
                                            color: #1d2b24;
                                            font-size: 15px;
                                        "
                                    >
                                        <a
                                            href="tel:${phoneLink}"
                                            style="
                                                color: #1d2b24;
                                                text-decoration: none;
                                            "
                                        >
                                            ${safePhone}
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Actions -->
                    <tr>
                        <td
                            class="email-padding"
                            align="center"
                            style="padding: 0 42px 43px;"
                        >
                            <a
                                href="tel:${phoneLink}"
                                class="action-button"
                                style="
                                    display: inline-block;
                                    margin-right: 8px;
                                    padding: 14px 23px;
                                    background-color: #1d2b24;
                                    border: 1px solid #1d2b24;
                                    border-radius: 50px;
                                    color: #ffffff;
                                    font-size: 13px;
                                    font-weight: bold;
                                    text-decoration: none;
                                "
                            >
                                Call Customer
                            </a>

                            <a
                                href="mailto:${safeEmail}"
                                class="action-button"
                                style="
                                    display: inline-block;
                                    margin-left: 8px;
                                    padding: 14px 23px;
                                    background-color: #fffdf9;
                                    border: 1px solid #b9975b;
                                    border-radius: 50px;
                                    color: #6f542a;
                                    font-size: 13px;
                                    font-weight: bold;
                                    text-decoration: none;
                                "
                            >
                                Reply by Email
                            </a>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td
                            align="center"
                            style="
                                padding: 25px 30px;
                                background-color: #1d2b24;
                            "
                        >
                            <p
                                style="
                                    margin: 0;
                                    color: #d7bb82;
                                    font-size: 11px;
                                    letter-spacing: 1px;
                                "
                            >
                                AURA WELL APPOINTMENT SYSTEM
                            </p>

                            <p
                                style="
                                    margin: 9px 0 0;
                                    color: #89928c;
                                    font-size: 10px;
                                "
                            >
                                This notification was generated automatically
                                from your website.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
    `;
};