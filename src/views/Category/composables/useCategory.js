import { ref, onMounted } from 'vue'
import { getCategoryAPI } from '@/apis/category'
import { useRoute } from 'vue-router'
import { onBeforeRouteUpdate } from 'vue-router';

export function useCategory() {
  // 获取分类数据
  const categoryData = ref({})
  const route = useRoute()
  const getCategoryData = async (id = route.params.id) => {
    const res = await getCategoryAPI(id)
    console.log(res);
    categoryData.value = res.result
  }

  onMounted(() => {
    // 获取路由参数 id, useRoute() -> route 等价于this.$route
    getCategoryData(route.params.id)
  })

  // 目标：路由参数变化的时候，可以把分类数据接口重新发送
  onBeforeRouteUpdate((to) => {
    getCategoryData(to.params.id)
  })

  return {
    categoryData
  }
}
