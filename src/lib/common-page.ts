import { ref } from 'vue'

export const useCommonPage = () => {
  const loading = ref(false)
  const advTable = ref<any>(null)
  const tableModel = ref({})
  
  const setDataSource = (data: any[], total: number) => {
    if (advTable.value && typeof advTable.value.setDataSource === 'function') {
      advTable.value.setDataSource(data, total)
    }
  }
  
  return {
    loading,
    advTable,
    tableModel,
    setDataSource
  }
}