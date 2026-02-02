import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface Props {
  params: { code: string };
}

export default async function QRPage({ params }: Props) {
  const qr = await prisma.qr.findUnique({
    where: { code: params.code },
  });

  if (!qr || !qr.active) {
    notFound();
  }

  const trackUrl = `https://open.spotify.com/track/${qr.spotifyTrackId}`;

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white px-6">
      <div className="max-w-sm w-full text-center space-y-6">
        <div>
          <h1 className="text-2xl font-bold">
            {qr.title ?? "Escanea y escucha"}
          </h1>
          {qr.subtitle && (
            <p className="text-gray-400 mt-2">{qr.subtitle}</p>
          )}
        </div>

        <a
          href={trackUrl}
          className="block bg-green-500 text-black font-semibold py-4 rounded-xl text-lg"
        >
          🎧 Abrir en Spotify
        </a>

        <p className="text-xs text-gray-500">
          Requiere Spotify instalado
        </p>
      </div>
    </main>
  );
}
