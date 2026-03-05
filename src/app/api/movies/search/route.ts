import { NextResponse } from "next/server";
import { searchMovies } from "../../../../lib/tmdb";
import { MovieListSchema } from "@gali/contracts/movie";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query")?.trim() ?? "";
    const rawPage = Number(searchParams.get("page") ?? "1");
    const page = Number.isFinite(rawPage) ? Math.min(500, Math.max(1, Math.trunc(rawPage))) : 1;

    if (!query) {
      return NextResponse.json({ error: "El parámetro query es obligatorio." }, { status: 400 });
    }

    const data = await searchMovies(query, page);
    const validated = MovieListSchema.parse(data);

    return NextResponse.json(validated, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "No se pudo completar la búsqueda.",
        detail: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}
