import InfoItem from "./InfoItem";

interface InfoCardProps {
  ip: string;
  location: string;
  timezone: string;
  isp: string;
}

export default function InfoCard({
  ip,
  location,
  timezone,
  isp,
}: InfoCardProps) {
  return (
    <div className="relative z-[1000] mx-auto -mt-16 w-[90%] max-w-6xl rounded-2xl bg-white p-8 shadow-2xl">
      <div className="grid grid-cols-1 gap-6 text-center md:grid-cols-4 md:text-left">
        <div className="md:border-r md:border-gray-200 md:pr-6">
          <InfoItem title="IP Address" value={ip} />
        </div>

        <div className="md:border-r md:border-gray-200 md:px-6">
          <InfoItem title="Location" value={location} />
        </div>

        <div className="md:border-r md:border-gray-200 md:px-6">
          <InfoItem title="Timezone" value={timezone} />
        </div>

        <div className="md:pl-6">
          <InfoItem title="ISP" value={isp} />
        </div>
      </div>
    </div>
  );
}