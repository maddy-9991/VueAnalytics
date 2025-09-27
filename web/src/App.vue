<script setup lang="ts">
import { onMounted, ref } from 'vue'
import LineChart from './LineChart.vue'
const kpis = ref<{name:string; value:number}[]>([])
const points = ref<{t:string; v:number}[]>([])
const API = import.meta.env.VITE_API_URL || 'http://localhost:4001/graphql'

async function gql(query: string, variables?: any){
  const res = await fetch(API, {
    method:'POST',
    headers:{ 'content-type':'application/json' },
    body: JSON.stringify({ query, variables })
  })
  return await res.json()
}

onMounted(async () => {
  const res1 = await gql(`query{ kpis { name value } }`)
  kpis.value = res1.data.kpis
  const res2 = await gql(`query($s:String!){ metric(series:$s){ t v } }`, { s:'revenue' })
  points.value = res2.data.metric
})
</script>

<template>
  <main style="font-family: ui-sans-serif; padding: 24px">
    <h1 style="margin:0">Vue Analytics Dashboard</h1>
    <section style="display:flex; gap:12px; margin-top:16px; flex-wrap: wrap">
      <div v-for="k in kpis" :key="k.name" style="border:1px solid #eee; border-radius:10px; padding:12px; min-width: 160px;">
        <div style="color:#666">{{k.name}}</div>
        <div style="font-size: 20px; font-weight: 700">{{k.value}}</div>
      </div>
    </section>
    <section style="margin-top:24px">
      <h3>Revenue (last 30h)</h3>
      <LineChart :points="points" />
    </section>
  </main>
</template>
