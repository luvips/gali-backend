import { NextResponse } from "next/server";
import { getMovieCredits } from "../../../../../lib/tmdb";
import { MovieCreditsSchema } from "@gali/contracts/credits";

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

    const data = await getMovieCredits(Math.trunc(movieId));
    const validated = MovieCreditsSchema.parse(data);

    return NextResponse.json(validated, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "No se pudieron obtener los créditos de la película.",
        detail: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}
