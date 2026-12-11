using System.Net;
using System.Net.Http.Json;
using System.Text;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Liga.Api.Tests;

public class PartidosEndpointsTests(WebApplicationFactory<Program> factory) : IClassFixture<WebApplicationFactory<Program>>
{
    private static StringContent Json(string cuerpo) => new(cuerpo, Encoding.UTF8, "application/json");

    [Fact]
    public async Task CA1_devuelve_201_con_el_partido_enviado()
    {
        var cliente = factory.CreateClient();

        var respuesta = await cliente.PostAsync("/partidos", Json("""
            {"id":13,"fecha":4,"local":"alvear","visitante":"curupay","golesLocal":2,"golesVisitante":2}
            """));

        Assert.Equal(HttpStatusCode.Created, respuesta.StatusCode);
        var partido = await respuesta.Content.ReadFromJsonAsync<Partido>();
        Assert.Equal(new Partido(13, 4, "alvear", "curupay", 2, 2), partido);
    }

    [Theory]
    [InlineData("""{"id":99,"fecha":4,"local":"no-existe","visitante":"boca","golesLocal":1,"golesVisitante":0}""", HttpStatusCode.NotFound)]
    [InlineData("""{"id":99,"fecha":4,"local":"river","visitante":"boca","golesLocal":-1,"golesVisitante":0}""", HttpStatusCode.BadRequest)]
    [InlineData("""{"id":99,"fecha":0,"local":"river","visitante":"boca","golesLocal":1,"golesVisitante":0}""", HttpStatusCode.BadRequest)]
    [InlineData("""{"id":1,"fecha":4,"local":"river","visitante":"boca","golesLocal":1,"golesVisitante":0}""", HttpStatusCode.Conflict)]
    public async Task CA2_rechaza_un_post_invalido(string json, HttpStatusCode codigoEsperado)
    {
        var cliente = factory.CreateClient();

        var respuesta = await cliente.PostAsync("/partidos", Json(json));

        Assert.Equal(codigoEsperado, respuesta.StatusCode);
        Assert.Contains("error", await respuesta.Content.ReadAsStringAsync(), StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task CA3_devuelve_los_partidos_del_equipo_en_orden_de_insercion()
    {
        var cliente = factory.CreateClient();

        var partidos = await cliente.GetFromJsonAsync<Partido[]>("/equipos/river/partidos");

        Assert.Equal(new[] { 1, 5, 10 }, partidos!.Select(p => p.Id).ToArray());
    }

    [Fact]
    public async Task CA4_devuelve_404_con_error_si_no_existe_el_equipo()
    {
        var cliente = factory.CreateClient();

        var respuesta = await cliente.GetAsync("/equipos/no-existe/partidos");

        Assert.Equal(HttpStatusCode.NotFound, respuesta.StatusCode);
        Assert.Contains("error", await respuesta.Content.ReadAsStringAsync(), StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    [Trait("Category", "E2E")]
    public async Task E2E_carga_un_resultado_y_lo_ve_al_consultar_el_equipo()
    {
        var cliente = factory.CreateClient();

        var carga = await cliente.PostAsync("/partidos", Json("""
            {"id":14,"fecha":4,"local":"sportivo","visitante":"curupay","golesLocal":3,"golesVisitante":0}
            """));
        Assert.Equal(HttpStatusCode.Created, carga.StatusCode);

        var partidos = await cliente.GetFromJsonAsync<Partido[]>("/equipos/sportivo/partidos");
        Assert.Contains(partidos!, p => p.Id == 14);
    }
}
