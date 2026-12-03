SELECT fecha, SUM(goles_local + goles_visitante) AS goles
FROM partidos
WHERE goles_local IS NOT NULL
GROUP BY fecha
ORDER BY fecha;
