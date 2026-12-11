public static class PartidosEndpoints
{
    public static void MapPartidos(this WebApplication app, Equipo[] equipos, List<Partido> partidos)
    {
        app.MapPost("/partidos", (SolicitudCargarPartido solicitud) =>
        {
            var error = Validar(solicitud, equipos, partidos);
            if (error is not null) return error;

            var partido = new Partido(solicitud.Id, solicitud.Fecha, solicitud.Local, solicitud.Visitante, solicitud.GolesLocal, solicitud.GolesVisitante);
            partidos.Add(partido);
            return Results.Created($"/equipos/{solicitud.Local}/partidos/{solicitud.Id}", partido);
        });

        app.MapGet("/equipos/{id}/partidos", (string id) =>
        {
            if (!equipos.Any(e => e.Id == id))
                return Results.NotFound(new { error = "No existe el equipo" });

            return Results.Ok(partidos.Where(p => p.Local == id || p.Visitante == id));
        });
    }

    private static IResult? Validar(SolicitudCargarPartido solicitud, Equipo[] equipos, List<Partido> partidos)
    {
        if (!equipos.Any(e => e.Id == solicitud.Local) || !equipos.Any(e => e.Id == solicitud.Visitante))
            return Results.NotFound(new { error = "No existe el equipo" });

        if (solicitud.GolesLocal < 0 || solicitud.GolesVisitante < 0 || solicitud.Fecha <= 0)
            return Results.BadRequest(new { error = "Goles o fecha invalidos" });

        if (partidos.Any(p => p.Id == solicitud.Id))
            return Results.Conflict(new { error = "Ya existe un partido con ese id" });

        return null;
    }
}
