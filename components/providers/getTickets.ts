import { getOpenTickets } from "../models/TicketModel";
import User from "../models/UserModel";

// output object format

// {
//     name: "Jane Copper",
//     username: "arman_vp",
//     subject: "Account issues",
//     email: "jane@microsoft.com",
//     responded: true,
//     description: "can't login to my account!",
//   }

export const getTickets = async (): Promise<any[]> => {
    let finalTickets = [];
    let userData = [];
    let tickets = await getOpenTickets();
  
    // Convert the values from the Map to an array using Array.from
    userData.push(...Array.from((await User.query()).values()));
  
    tickets.forEach((ticket) => {
      userData.forEach((user) => {
        if (ticket.user === user.uid) {
          finalTickets.push({
            subject: ticket.title,
            description: ticket.description,
            responded: ticket.state,
            name: `${user.name.first} ${user.name.last}`,
            username: user.username,
            email: user.email,
            ticketId: ticket.uid
          });
        }
      });
    });
  
    console.log(finalTickets);
    return finalTickets;
  };
  
