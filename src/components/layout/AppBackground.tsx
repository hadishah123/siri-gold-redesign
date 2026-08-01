export default function AppBackground() {
  return (
    <>
      {/* Base */}
      <div className="fixed inset-0 -z-30 bg-[#FCFAF5]" />

      {/* Darker Gold Square Grid */}
      <div
        className="fixed inset-0 -z-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201,162,39,0.35) 2px, transparent 2px),
            linear-gradient(90deg, rgba(201,162,39,0.35) 2px, transparent 2px)
          `,
          backgroundSize: "120px 120px",
        }}
      />

      {/* Luxury Gold Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-48 -top-48 h-[650px] w-[650px] rounded-full bg-yellow-400/15 blur-[220px]" />

        <div className="absolute right-[-180px] top-1/4 h-[550px] w-[550px] rounded-full bg-amber-400/15 blur-[200px]" />

        <div className="absolute bottom-[-150px] left-1/3 h-[500px] w-[500px] rounded-full bg-yellow-300/15 blur-[180px]" />
      </div>
    </>
  );
}