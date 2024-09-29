// "use server";

import axios from 'axios';
import APIKeyModel from '../models/APIKey';

export const useFetch = async (pathName: string,) => {

  const url = process.env.NEXT_PUBLIC_API_URL + pathName;

  let apiKey = new APIKeyModel()
  apiKey = await apiKey.getInstance()

  const response = await fetch(url, {
    method: "GET",
    headers: {
      id: "1QjYqzdHaooxz6AkyC54",
      Authorization: "Bearer " + apiKey.apikey,
    },
  });

  const json = await response.json();
  await apiCheck(json)

  if (!response.ok) {
    console.log(response.body);
    
    throw new Error(`Response status: ${response.status}`);
  }

  return json
}

const apiCheck = async (response: any) => {
  const url = "http://127.0.0.1:5001/embodyxruniversity/us-central1/apikeyRotationCheck"
  const r = await axios.post(url, {
    apikey: response.apikey,
  })

}