<template>
    <h1>Hello World!</h1>
    <f-button type="primary" @click="handleChange">add</f-button>
    <f-pagination v-model:current="current" :total="50" show-less-items />
</template>

<script setup lang="ts">   
import { get } from "./utils/myAjax.js" 
import { onMounted,ref } from 'vue';


{
    let fn = (arr:(number|string)[]) : number|string => {
        return arr[1]
    }
    let arr = ["123",123]
    console.log(fn(arr).length);

}

const current = ref(1)
const handleChange = () => {
    current.value ++
}

async function fetchData(){
    try{
        const res = await get('http://localhost:3000/api/weather')
        console.log("响应结果",res);
    }catch(e){
        console.error(e);
    }
}
onMounted(()=>{
    fetchData()
})
</script>

<style></style>