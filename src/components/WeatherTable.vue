<!-- src/components/WeatherTable.vue -->
<template>
    <section class="wrap">
        <header class="header">
            <h2>Prakiraan Suhu per Jam — Jakarta</h2>
            <div class="actions">
                <button @click="loadAll" :disabled="loading">Tampilkan semua</button>
                <button @click="loadTop10" :disabled="loading">Tampilkan 10 data pertama</button>
            </div>
        </header>

        <p v-if="error" class="error">⚠️ {{ error }}</p>
        <p v-if="loading">Memuat data...</p>

        <table v-if="!loading && rows.length" class="tbl">
            <thead>
                <tr>
                    <th>time (GMT→WIB)</th>
                    <th>temperature_2m (°C)</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(r, idx) in rows" :key="idx">
                    <td>{{ toJakarta(r.timeISO) }}</td>
                    <td>{{ r.temperature?.toFixed?.(1) ?? '-' }}</td>
                </tr>
            </tbody>
        </table>

        <p v-if="!loading && !rows.length">Belum ada data. Klik salah satu tombol di atas.</p>
    </section>
</template>

<script setup>
import { ref } from 'vue';
import { fetchHourlyTemps } from '@/services/openMeteo';

const rows = ref([]);
const loading = ref(false);
const error = ref('');

function toJakarta(isoStr) {
    // API mengembalikan GMT; tampilkan dalam zona Asia/Jakarta, format lokal
    const d = new Date(isoStr + ':00Z'); // pastikan dianggap UTC
    const fmt = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit'
    });
    return fmt.format(d); // contoh: 04/11/2025 07.00
}

async function loadAll() {
    await load({ limit: null });
}
async function loadTop10() {
    await load({ limit: 10 });
}

async function load({ limit }) {
    error.value = '';
    loading.value = true;
    rows.value = [];
    try {
        const { rows: all } = await fetchHourlyTemps();
        rows.value = Array.isArray(all) ? (limit ? all.slice(0, limit) : all) : [];
    } catch (e) {
        error.value = e?.message ?? 'Terjadi kesalahan';
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped>
.wrap {
    max-width: 880px;
    margin: 24px auto;
    padding: 16px;
}

.header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
}

.actions {
    display: flex;
    gap: 8px;
}

button {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    cursor: pointer;
    background: #fff;
}

button[disabled] {
    opacity: .6;
    cursor: not-allowed;
}

.tbl {
    width: 100%;
    border-collapse: collapse;
    margin-top: 12px;
}

.tbl th,
.tbl td {
    border: 1px solid #eee;
    padding: 8px 10px;
    text-align: left;
}

.tbl thead th {
    background: #f7f7f7;
}

.error {
    color: #b00020;
}
</style>