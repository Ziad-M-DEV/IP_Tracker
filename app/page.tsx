"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import Header from "@/components/Header";
import InfoCard from "@/components/InfoCard";

import { getIpData } from "@/lib/ipify";
import { IpResponse } from "@/types/ip";

const Map = dynamic(() => import("@/components/Map"), {
  ssr: false,
});

export default function Home() {
  const [ipData, setIpData] = useState<IpResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleSearch = async (query: string) => {
    try {
      setLoading(true);
      setError("");

      const data = await getIpData(query);

      setIpData(data);
    } catch (error) {
      console.error(error);
      setError("Invalid IP address or domain.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getIpData();
        setIpData(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <main className="flex h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-black"></div>
      </main>
    );
  }

  return (
    <main>
      <Header
        onSearch={handleSearch}
        error={error}
      />

      <InfoCard
        ip={ipData?.ip ?? "ip address not found"}
        location={`${ipData?.location?.city ?? ""}, ${ipData?.location?.country ?? ""}`}
        timezone={`UTC ${ipData?.location?.timezone ?? ""}`}
        isp={ipData?.isp ?? ""}
      />

      <Map
        lat={ipData?.location?.lat ?? 30.0444}
        lng={ipData?.location?.lng ?? 31.2357}
      />
    </main>
  );
}