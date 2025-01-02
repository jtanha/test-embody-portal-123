"use server"

import { MailtrapClient } from "mailtrap";

export async function sendEmailResponse(firstName, recieverEmail, created_at, question, answer) {
    const TOKEN = "bd5d9e6837742c057e4ab8157c653864";

    const client = new MailtrapClient({
      token: TOKEN,
    });

    const sender = {
      email: "info@embodyxr.com",
      name: "EmbodyXR",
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
        template_uuid: "7aa5000d-526c-43c0-81a4-8d6b0d249ffe",
        template_variables: {
          "name": firstName,
          "question": question,
          "answer": answer,
          "created_at": created_at,
          "response_at": (new Date(Date.now())).toDateString()
        },
      });
      console.log("Email sent successfully:", result);
    } catch (error) {
      console.error("Error sending email:", error);
    }
}