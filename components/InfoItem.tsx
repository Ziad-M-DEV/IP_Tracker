interface InfoItemProps {
  title: string;
  value: string;
}

export default function InfoItem({
  title,
  value,
}: InfoItemProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[11px] font-bold uppercase tracking-[2px] text-gray-400">
        {title}
      </span>

      <p className="break-words text-xl font-semibold text-gray-900 md:text-2xl">
        {value || "N/A"}
      </p>
    </div>
  );
}