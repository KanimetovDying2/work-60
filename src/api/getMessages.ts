import type { Message } from "../types";

const URL = "http://146.185.154.90:8000/messages";

export const getMessages = async (
  datetime?: string | null,
): Promise<Message[]> => {
  try {
    let sideUrl = URL;

    if (datetime) {
      sideUrl = URL + "?datetime=" + datetime;
    }
    const response = await fetch(sideUrl);

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};
