<template>
	<div class="list-page">
        <div class="breadcrumb-wrapper" style="width: 100%;">
            <div class="back_view" v-if="centerType">
                <el-button class="back_btn" @click="backClick">返回</el-button>
            </div>
            <div class="bread_view">
                <el-breadcrumb separator=">" class="breadcrumb">
                    <el-breadcrumb-item class="first_breadcrumb" :to="{ path: '/' }">首页</el-breadcrumb-item>
                    <el-breadcrumb-item class="second_breadcrumb" v-for="(item,index) in breadList" :key="index">{{item.name}}</el-breadcrumb-item>
                </el-breadcrumb>
            </div>
        </div>
  <div class="list-box">
		<div class="list_search">
			<div class="search_view">
				<div class="search_label">
					试卷名称：
				</div>
				<div class="search_box">
					<el-input class="search_inp" v-model="searchQuery.name" placeholder="试卷名称"
						clearable>
					</el-input>
				</div>
			</div>
			<div class="search_btn_view">
				<el-button class="search_btn" type="primary" @click="searchClick">搜索</el-button>
			</div>
		</div>



				<div class="table_view">
					<el-table v-loading="listLoading" border :stripe='false' @selection-change="handleSelectionChange" ref="table"
						:data="list" @row-click="listChange">
						<el-table-column type="selection" width="55" :resizable='true' align="center" header-align="center" />
						<el-table-column label="序号" width="120" :resizable='true' align="center" header-align="center">
							<template #default="scope">{{ scope.$index + 1}}</template>
						</el-table-column>
						<el-table-column label="试卷名称" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.name}}
							</template>
						</el-table-column>
						<el-table-column label="考试时长(分钟)" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.time}}
							</template>
						</el-table-column>
                        <el-table-column label="试卷状态"
                                         :formatter="exampaperStatusFormatter"
                                         :resizable='true'
                                         align="center"
                                         header-align="center">
                        </el-table-column>
						<el-table-column label="操作" class-name="operation-cell" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								<el-button class="exam_btn" @click="examClick(scope.row.id)" size="small">开始考试</el-button>
							</template>
						</el-table-column>
					</el-table>
				</div>

				<el-pagination
					background
					:layout="layouts.join(',')"
					:total="total"
					:page-size="listQuery.limit"
                    v-model:current-page="listQuery.page"
					prev-text="上一页"
					next-text="下一页"
					:hide-on-single-page="false"
					@size-change="sizeChange"
					@current-change="currentChange"/>

  </div>

	</div>
</template>
<script setup>
	import {
		reactive,
		ref,
		getCurrentInstance,
		nextTick,
		onMounted,
        computed,
	} from 'vue'
	import {
		useRoute,
		useRouter
	} from 'vue-router'
    import {
        useStore
    } from 'vuex';
    const store = useStore()
    const user = computed(()=>store.getters['user/session'])
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const router = useRouter()
	const route = useRoute()
	
	//基础信息
	const tableName = 'exampaper'
	const formName = '考试'
	const breadList = ref([{
		name: formName
	}])
	//基础信息
	onMounted(() => {})
	//列表数据
	const list = ref(null)
	const table = ref(null)
	const listQuery = ref({
		page: 1,
		limit: 20,
		sort: 'id',
		status: '启用'
	})
	const searchQuery = ref({})
	const selRows = ref([])
	const listLoading = ref(false)
	const listChange = (row) => {
		nextTick(() => {
			table.value.clearSelection()
			table.value.toggleRowSelection(row)
		})
	}
	//列表
	const getList = () => {
		listLoading.value = true
		let params = JSON.parse(JSON.stringify(listQuery.value))
		params['sort'] = 'id'
		params['order'] = 'desc'
		if (searchQuery.value.name && searchQuery.value.name != '') {
			params['name'] = '%' + searchQuery.value.name + '%'
		}
		if(searchQuery.value.name&&searchQuery.value.name!=''){
			params.name = '%' + searchQuery.value.name + '%'
		}
		context?.$http({
			url: `${tableName}/list`,
			method: 'get',
			params: params
		}).then(res => {
			listLoading.value = false
			list.value = res.data.data.list
			total.value = Number(res.data.data.total)
		})
	}
	//多选
	const handleSelectionChange = (e) => {
		selRows.value = e
	}
	//列表数据
	//分页
	const layouts = ref(["total","prev","pager","next","sizes"])
	const total = ref(0)
	const sizeChange = (size) => {
		listQuery.value.limit = size
		getList()
	}
	const currentChange = (page) => {
		listQuery.value.page = page
		getList()
	}
	//分页
	//搜索
	const searchClick = () => {
		listQuery.value.page = 1
		getList()
	}
	//开始考试
	const examClick = (id) => {
		if (id) {
			context?.$http({
				url: `examrecord/deleteRecords?userid=${context?.$toolUtil.storageGet('userid')}&&paperid=${id}`,
				method: 'post'
			})
			router.push(`/examination?id=${id}`)
		}
	}
	//表单

	//判断是否从个人中心跳转
	const centerType = ref(false)
	//返回
	const backClick = () => {
		router.push(`/index/${context?.$toolUtil.storageGet('frontSessionTable')}Center`)
	}
    const exampaperStatusFormatter =(row, column)=> {
        if (!row.status) return ''
        const s = String(row.status)
        if (s === '1' || s === '启用') return '启用'
        if (s === '0' || s === '禁用') return '禁用'
        return s
    }
	//下拉列表
	//初始化
	const init = async () => {
		if (route.query.centerType) {
			centerType.value = true
		}
        if(context.$toolUtil.storageGet('frontToken')){
            await store.dispatch('user/getSession')
        }
		getList()
	}
	init()
</script>
<style lang="scss" scoped>
	// 数据盒子
	.page_list {
		//列表
		.data_box {
			.data_view {
				// 表格样式
				.el-table {
					:deep(.el-table__body-wrapper) {
						tbody {
						}
					}
				}
			}
		}
	}
</style>