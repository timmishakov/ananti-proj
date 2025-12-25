import { supabase } from "@/lib/supabaseClient";

export default async function RoomPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const { data: room, error } = await supabase
    .from("rooms")
    .select("id, code, name, is_active, is_occupied")
    .eq("code", code)
    .maybeSingle();

  if (error) {
    return (
      <main className="p-6">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm opacity-80">{error.message}</p>
      </main>
    );
  }

  if (!room || !room.is_active) {
    return (
      <main className="p-6">
        <h1 className="text-xl font-semibold">Invalid or inactive room link</h1>
        <p className="mt-2 text-sm opacity-80">
          Please scan the QR code inside your room again, or contact reception.
        </p>
      </main>
    );
  }

  if (!room.is_occupied) {
    return (
      <main className="p-6">
        <h1 className="text-xl font-semibold">{room.name}</h1>
        <p className="mt-2 text-sm opacity-80">
          This unit is currently marked as unoccupied.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4">
      <header className="sticky top-0 bg-white/80 backdrop-blur border-b -mx-4 px-4 py-3">
        <div className="text-sm opacity-70">Welcome</div>
        <div className="text-lg font-semibold">{room.name}</div>
      </header>

      <section className="mt-4 space-y-3">
        <div className="rounded-2xl border p-4 shadow-sm">
          <h2 className="font-semibold">Menu (coming next)</h2>
          <p className="text-sm opacity-80 mt-1">
            Browse food & drinks and place an order.
          </p>
        </div>

        <div className="rounded-2xl border p-4 shadow-sm">
          <h2 className="font-semibold">Request service (coming next)</h2>
          <p className="text-sm opacity-80 mt-1">
            Report issues or request towels/housekeeping.
          </p>
        </div>

        <div className="rounded-2xl border p-4 shadow-sm">
          <h2 className="font-semibold">Chat assistant (later)</h2>
          <p className="text-sm opacity-80 mt-1">
            AI summarization + routing to staff.
          </p>
        </div>
      </section>
    </main>
  );
}
