using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Liga.Api.Tests;

public class EquiposTests(WebApplicationFactory<Program> factory) : IClassFixture<WebApplicationFactory<Program>>
{
    [Fact]
    public async Task Devuelve_los_8_equipos()
    {
        var equipos = await factory.CreateClient().GetFromJsonAsync<Equipo[]>("/equipos");

        Assert.Equal(8, equipos!.Length);
    }

    [Fact]
    [Trait("Category", "E2E")]
    public async Task E2E_la_api_responde_la_lista_por_http()
    {
        var respuesta = await factory.CreateClient().GetAsync("/equipos");

        respuesta.EnsureSuccessStatusCode();
        Assert.Contains("Boca Unidos", await respuesta.Content.ReadAsStringAsync());
    }
}
