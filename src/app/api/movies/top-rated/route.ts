import { NextResponse } from "next/server";
import { getTopRatedMovies } from "../../../../lib/tmdb";
import { MovieListSchema } from "@gali/contracts/movie";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const rawPage = Number(searchParams.get("page") ?? "1");
    const page = Number.isFinite(rawPage) ? Math.min(500, Math.max(1, Math.trunc(rawPage))) : 1;

    const data = await getTopRatedMovies(page);
    const validated = MovieListSchema.parse(data);

    return NextResponse.json(validated, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "No se pudieron obtener las películas mejor valoradas.",
        detail: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}
