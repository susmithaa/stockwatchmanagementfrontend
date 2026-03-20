export default function OrderTimeline({ timeline }) {
  if (!timeline) return null;

  return (
    <div className="border-l-2 pl-4 mt-4 space-y-2">
      {timeline.map((t, index) => (
        <div key={index}>
          <p className="font-medium capitalize">{t.status}</p>
          <p className="text-xs text-gray-500">
            {new Date(t.date).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}