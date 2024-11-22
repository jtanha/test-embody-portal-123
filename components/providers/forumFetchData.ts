import { where } from "firebase/firestore";
import Forum from "../models/ForumModel";
import User from "../models/UserModel";

export const fetchForum = async () => {
  const forums = await Forum.query();
  const users = await User.query();

  let fetchData = [];

  forums.forEach((forum) => {
    users.forEach((user) => {
      if (user.uid === forum.userId) {
        // Initialize data as an empty object each time
        let data = {
          id: forum.id,
          title: forum.title,
          question: forum.question,
          name: user.name.first + " " + user.name.last,
          dateTime: forum.dateTime,
          profile: user.profile,
          medicalspecialties: user.medicalspecialties,
          answers: forum.answers,
        };

        // Push the new data to fetchData
        fetchData.push(data);
      }
    });
  });

  return fetchData;
};

export const fetchForumId = async (id: string) => {
  const forums = await Forum.query();
  const users = await User.query();

  let fetchData;

  forums.forEach((forum) => {
    if (id == forum.id) {
      users.forEach((user) => {
        if (user.uid === forum.userId) {
          // Initialize data as an empty object each time
          let data = {
            id: forum.id,
            title: forum.title,
            question: forum.question,
            name: user.name.first + " " + user.name.last,
            dateTime: forum.dateTime,
            profile: user.profile,
            medicalspecialties: user.medicalspecialties,
            answers: forum.answers,
          };

          // Push the new data to fetchData
          fetchData = data;
          return;
        }
      });
    }
  });

  return fetchData;
};


export const fetchAnswers = async (id: string) => {
    const forums = await Forum.query();
    const users = await User.query();
    
    const forum = forums.find(forum => forum.id === id);
    
    let fetchData = [];

    console.log(forum);
    
  
    forum?.answers.forEach((answer) => {
        users.forEach((user) => {
            if (user.uid === answer.userId) {
                
                // Initialize data as an empty object each time
                let data = {
                    id: forum.id,
                    answer: answer.answer,
                    name: user.name.first + " " + user.name.last,
                    dateTime: answer.dateTime,
                    profile: user.profile,
                    medicalspecialties: user.medicalspecialties,
                    answers: answer.answers,
                };
            // Push the new data to fetchData
            fetchData.push(data);
          }
        });
    });

    console.log(fetchData);
    
  
    return fetchData;
  };
