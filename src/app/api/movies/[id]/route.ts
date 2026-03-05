import { NextResponse } from "next/server";
import { getMovieDetails } from "../../../../lib/tmdb";
import { MovieDetailSchema } from "@gali/contracts/movie-detail";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const movieId = Number(id);

    if (!Number.isFinite(movieId) || movieId <= 0) {
      return NextResponse.json({ error: "El id de película no es válido." }, { status: 400 });
    }

    const data = await getMovieDetails(movieId);
    const validated = MovieDetailSchema.parse(data);

    return NextResponse.json(validated, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "No se pudo obtener el detalle de la película.",
        detail: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}
