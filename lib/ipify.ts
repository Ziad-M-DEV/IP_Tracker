import { IpResponse } from "@/types/ip";

const API_KEY = process.env.NEXT_PUBLIC_IPIFY_API_KEY;

export async function getIpData(query?: string): Promise<IpResponse> {
  let url = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}`;

  if (query) {
    const isIP = /^(\d{1,3}\.){3}\d{1,3}$/.test(query);

    url += isIP
      ? `&ipAddress=${query}`
      : `&domain=${query}`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch IP data");
  }

  return response.json();
}