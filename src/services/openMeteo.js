// src/services/openMeteo.js
const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m';

export async function fetchHourlyTemps() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Gagal mengambil data dari Open-Meteo');
    const json = await res.json();

    // Normalisasi: gabungkan time[] dan temperature_2m[] jadi array objek
    const times = json?.hourly?.time ?? [];
    const temps = json?.hourly?.temperature_2m ?? [];
    const rows = times.map((t, i) => ({
        timeISO: t,                 // "2025-11-04T00:00"
        temperature: temps[i] ?? null
    }));

    return {
        timezone: json?.timezone ?? 'GMT',
        rows
    };
}