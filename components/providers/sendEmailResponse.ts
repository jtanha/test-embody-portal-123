"use server"

import { MailtrapClient } from "mailtrap";

export async function sendEmailResponse(firstName, recieverEmail, text, subject) {
    const TOKEN = "bd5d9e6837742c057e4ab8157c653864";

    const client = new MailtrapClient({
      token: TOKEN,
    });

    const sender = {
      email: "info@embodyxr.com",
      name: "EmbodyXR.ai",
    };

    const recipients = [
      {
        email: recieverEmail,
      },
    ];

    try {
      const result = await client.send({
        from: sender,
        to: recipients,
        subject: subject,
        text: text,
        // template_uuid: "e1cbb31c-eb00-4d0e-bbc6-7923f8418dfb",
        // template_variables: {
        //   "company_info_name": "EmbodyXR",
        //   "name": firstName,
        //   "company_info_address": "118 Bay Lane Centerville, MA 02632, USA",
        //   "company_info_city": "Boston",
        //   "company_info_zip_code": "Test_Company_info_zip_code",
        //   "company_info_country": "USA",
        // },
      });
      console.log("Email sent successfully:", result);
    } catch (error) {
      console.error("Error sending email:", error);
    }
}