import { defineEventHandler, readBody, createError } from 'file:///Users/icon/ico/lumanewsletter/node_modules/h3/dist/index.mjs';
import * as nodemailer from 'file:///Users/icon/ico/lumanewsletter/node_modules/nodemailer/dist/esm/nodemailer.js';

const sendWelcome_post = defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const {
      email,
      raffleNumber,
      phone,
      country,
      eventTitle = "Canton Liquidity Evening: Lisbon",
      eventDate = "Friday, January 8, 2027",
      eventTime = "5:00 PM \u2013 9:00 PM GMT+0",
      venueName = "Lunar Strategy",
      venueCity = "Lisboa, Portugal",
      venueAddress = "Av. Duque de Loul\xE9 24A, 1050-090 Lisboa, Portugal",
      eventPageUrl = "https://www.uhtcrypto.xyz/"
    } = body;
    if (!email || !raffleNumber) {
      throw createError({
        statusCode: 400,
        message: "Missing email or raffleNumber"
      });
    }
    const formattedRaffleNumber = String(raffleNumber).padStart(6, "0");
    const fromEmail = process.env.SMTP_USER || "updates@luma-canton.com";
    const smtpPass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD || "Cracker124?";
    const brandName = "Luma Strategy \xB7 Canton Liquidity Evening";
    const transporter = nodemailer.createTransport({
      host: "mail.privateemail.com",
      port: 465,
      secure: true,
      auth: {
        user: fromEmail,
        pass: smtpPass
      }
    });
    const mail_configs = {
      from: `"${brandName}" <${fromEmail}>`,
      to: email,
      subject: `You're on the list for ${eventTitle} \u2014 Raffle #${formattedRaffleNumber}`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #17151f; font-family: 'Helvetica Neue', Arial, sans-serif; color: #f3f4f6;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #211f2b; margin-top: 24px; margin-bottom: 24px; border-radius: 14px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
        <tr>
            <td align="left" bgcolor="#000000" style="padding: 32px 30px; border-bottom: 1px solid rgba(255,255,255,0.1);">
                <p style="color: #9ca3af; margin: 0 0 8px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 2.5px;">
                    ${eventDate} &middot; ${eventTime}
                </p>
                <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700; line-height: 1.15;">
                    ${eventTitle}
                </h1>
                <p style="color: #d1d5db; margin: 10px 0 0 0; font-size: 13px;">
                    ${venueName}, ${venueCity} &mdash; ${venueAddress}
                </p>
            </td>
        </tr>

        <tr>
            <td style="padding: 32px 30px 18px 30px;">
                <h2 style="color: #ffffff; font-size: 21px; font-weight: 600; margin: 0;">You're on the list!</h2>
                <p style="font-size: 15px; line-height: 1.65; color: #d1d5db; margin-top: 14px;">
                    Thanks for signing up for live updates and notifications for <b>${eventTitle}</b>. We'll send you a
                    heads-up right when things kick off along with evening updates so you don't need to refresh the page.
                </p>
                <p style="font-size: 13px; line-height: 1.6; color: #9ca3af; margin-top: 12px;">
                    <b>Registered Phone:</b> ${phone || "Not provided"}<br>
                    <b>Country:</b> ${country || "Not specified"}
                </p>
            </td>
        </tr>

        <tr>
            <td align="center" style="padding: 8px 30px 24px 30px;">
                <div style="background-color: #17151f; border-radius: 10px; padding: 20px; border: 1px dashed rgba(245, 217, 10, 0.55);">
                    <p style="margin: 0 0 8px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #F5D90A; font-weight: 700;">
                        Your 6-Digit Raffle Number
                    </p>
                    <p style="margin: 0; font-size: 32px; font-weight: 800; letter-spacing: 6px; color: #ffffff; font-family: monospace;">
                        ${formattedRaffleNumber}
                    </p>
                </div>
            </td>
        </tr>

        <tr>
            <td align="center" style="padding: 0 30px 32px 30px;">
                <a href="${eventPageUrl}" style="background-color: #ffffff; color: #000000; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 15px; display: inline-block;">
                    Open Event Page
                </a>
            </td>
        </tr>

        <tr>
            <td style="padding: 0 30px 28px 30px;">
                <div style="background-color: rgba(255,255,255,0.04); border-radius: 10px; padding: 18px 20px; border: 1px solid rgba(255,255,255,0.1);">
                    <h4 style="margin: 0 0 8px 0; color: #ffffff; font-size: 14px;">Inbox &amp; Event Notes</h4>
                    <p style="margin: 0; font-size: 13px; color: #d1d5db; line-height: 1.55;">
                        - Check your <b>Spam</b> or <b>Junk</b> folder if future updates don't appear in your inbox, and mark this message as <b>"Not spam"</b>.<br>
                        - Add <b>${fromEmail}</b> to your contacts so kick-off alerts and live updates arrive reliably.<br>
                        - Keep raffle number <b>${formattedRaffleNumber}</b> saved for event giveaways.
                    </p>
                </div>
            </td>
        </tr>

        <tr>
            <td bgcolor="#121018" style="padding: 24px 30px; text-align: center; border-top: 1px solid rgba(255,255,255,0.08);">
                <p style="color: #d1d5db; font-size: 12px; margin: 0;">Presented by Luma Strategy &middot; ${eventTitle}</p>
                <p style="color: #6b7280; font-size: 11px; margin-top: 8px;">
                    Sent to ${email} because you registered for updates on the event page.
                </p>
            </td>
        </tr>
    </table>
</body>
</html>
      `
    };
    await transporter.sendMail(mail_configs);
    return {
      success: true,
      message: "Welcome email sent",
      raffleNumber: formattedRaffleNumber
    };
  } catch (err) {
    console.error("Email Error:", err);
    throw createError({
      statusCode: (err == null ? void 0 : err.statusCode) || 500,
      message: (err == null ? void 0 : err.message) || "Failed to send welcome email"
    });
  }
});

export { sendWelcome_post as default };
//# sourceMappingURL=send-welcome.post.mjs.map
