import { NextResponse } from "next/server";
import { getSimilarMovies } from "../../../../../lib/tmdb";
import { MovieListSchema } from "@gali/contracts/movie";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const movieId = Number(id);

    if (!Number.isFinite(movieId) || movieId <= 0) {
      return NextResponse.json({ error: "El id de película no es válido." }, { status: 400 });
    }

    const { searchParams } = new URL(req.url);
    const rawPage = Number(searchParams.get("page") ?? "1");
    const page = Number.isFinite(rawPage) ? Math.min(500, Math.max(1, Math.trunc(rawPage))) : 1;

    const data = await getSimilarMovies(Math.trunc(movieId), page);
    const validated = MovieListSchema.parse(data);

    return NextResponse.json(validated, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "No se pudieron obtener películas similares.",
        detail: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}
