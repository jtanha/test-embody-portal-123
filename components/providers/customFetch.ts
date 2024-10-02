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

  console.log("----------1-------------------------------------------------------");
  console.log(json);
  console.log("-----------------------------------------------------------------");

  await apiCheck(json)

  if (!response.ok) {

    throw new Error(`Response status: ${response.status}`);
  }

  return json
}

const apiCheck = async (response: any) => {

  const url = "https://apikeyrotationcheck-sibk5zhata-uc.a.run.app"
  const r = await axios.post(url, {
    apikey: response.apikey,
  })
  console.log("-------------------------------2--");
  console.log(r);
  console.log("---------------------------------");

}