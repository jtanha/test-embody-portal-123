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
    try {
      response = await fetch(url, {
        method: "GET",
        cache: "no-cache",
        headers: {
          id: "1QjYqzdHaooxz6AkyC54",
          Authorization: "Bearer " + apiKey.apikey,
        },
      });
      json = await response.json();
    } catch (error) {
      console.error('Fetch error:', {
        url,
        error: error.message,
        stack: error.stack
      });
      throw error;
    }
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
      console.error('Axios POST error:', {
        url,
        body,
        error: error.message,
        response: error.response?.data,
        status: error.response?.status,
        stack: error.stack
      });
      throw error;
    }
  }

  await apiCheck(json)

  if (!response.ok) {
    console.error('Response not OK:', {
      status: response.status,
      statusText: response.statusText,
      url
    });
    throw new Error(`Response status: ${response}`);
  }

  return json
}

const apiCheck = async (response: any) => {
  if (response != null) {
    try {
      const url = "https://apikeyrotationcheck-sibk5zhata-uc.a.run.app"
      const r = await axios.post(url, {
        apikey: response.apikey,
      })
      if (r.status === 200) {
        console.log("API key is valid");
      } else {
        console.warn("API key validation returned unexpected status:", {
          status: r.status,
          statusText: r.statusText
        });
      }
    } catch (error) {
      console.error('API key validation error:', {
        error: error.message,
        response: error.response?.data,
        status: error.response?.status,
        stack: error.stack
      });
    }
  }
}