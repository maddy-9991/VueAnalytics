<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip } from 'chart.js'
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip)

interface Point { t: string; v: number }
const props = defineProps<{ points: Point[] }>()
const canvas = ref<HTMLCanvasElement | null>(null)
let chart: Chart | null = null

const render = () => {
  if (!canvas.value) return
  const labels = props.points.map(p => new Date(p.t).toLocaleTimeString())
  const data = props.points.map(p => p.v)
  if (chart) chart.destroy()
  chart = new Chart(canvas.value.getContext('2d')!, {
    type: 'line',
    data: { labels, datasets: [{ data, fill: false }] },
    options: { responsive: true, plugins: { legend: { display: false } } }
  })
}

onMounted(render)
watch(() => props.points, render)
</script>

<template>
  <canvas ref="canvas"></canvas>
</template>
