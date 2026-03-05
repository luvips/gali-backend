import { NextResponse } from "next/server";
import { discoverMovies } from "../../../../lib/tmdb";
import { MovieListSchema } from "@gali/contracts/movie";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const rawPage = Number(searchParams.get("page") ?? "1");
    const page = Number.isFinite(rawPage) ? Math.min(500, Math.max(1, Math.trunc(rawPage))) : 1;

    const rawGenre = searchParams.get("genre");
    const parsedGenre = rawGenre === null ? null : Number(rawGenre);
    const genre =
      parsedGenre === null || Number.isNaN(parsedGenre)
        ? undefined
        : Math.max(0, Math.trunc(parsedGenre)) || undefined;

    const rawType = searchParams.get("type");
    const type = rawType === "top_rated" || rawType === "popular" ? rawType : "popular";

    const data = await discoverMovies({ genre, type, page });
    const validated = MovieListSchema.parse(data);

    return NextResponse.json(validated, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "No se pudieron descubrir películas.",
        detail: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}
