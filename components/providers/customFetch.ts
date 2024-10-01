// "use server";

import axios, { AxiosResponse } from 'axios';
import APIKeyModel from '../models/APIKey';

export const customFetch = async (pathName: string, body?: Partial<{}>): Promise<AxiosResponse | any> => {

  const url = process.env.NEXT_PUBLIC_API_URL + pathName;

  let apiKey = new APIKeyModel()
  apiKey = await apiKey.getInstance()

  let response: Response = new Response;
  let json: any | AxiosResponse = null

  if (body == undefined) {
    response = await fetch(url, {
      method: "GET",
      headers: {
        id: "1QjYqzdHaooxz6AkyC54",
        Authorization: "Bearer " + apiKey.apikey,
      },
    });
    json = await response.json();

  } else {
    try {
      const r = await axios.post(url, body, {
        headers: {
          id: "1QjYqzdHaooxz6AkyC54",
          Authorization: "Bearer " + apiKey.apikey,
        },
      })

      json = r.data
      
    } catch (error) {
      console.log(error);
    }
  }

  await apiCheck(json)


  if (!response.ok) {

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