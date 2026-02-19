<template>
	<div class="list-page">
        <div class="breadcrumb-wrapper" style="width: 100%;">
            <div class="back_view" v-if="centerType">
                <el-button class="back_btn" @click="backClick">返回</el-button>
            </div>
        </div>
          <div class="list-box">
		<div class="list_search">
			<div class="search_view">
				<div class="search_label">
                    {{blockName}}名称：
				</div>
				<div class="search_box">
					<el-input class="search_inp" v-model="searchQuery.papername" placeholder="请输入"
						size="small" clearable>
					</el-input>
				</div>
			</div>
			<div class="search_view">
				<div class="search_label">
					题目名称：
				</div>
				<div class="search_box">
					<el-input class="search_inp" v-model="searchQuery.questionname" placeholder="题目名称" size="small" clearable>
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
						<el-table-column type="selection" width="55"  :resizable='true' align="center" header-align="center" />
						<el-table-column label="序号" width="120" :resizable='true' align="center" header-align="center">
							<template #default="scope">{{ scope.$index + 1}}</template>
						</el-table-column>
						<el-table-column label="C语言题库名称" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.papername}}
							</template>
						</el-table-column>
						<el-table-column label="题目名称" :resizable='true' align="center" header-align="center">
							<template #default="scope">
                                {{ formatRichText(scope.row.questionname) }}
							</template>
						</el-table-column>
						<el-table-column label="考生答案" :resizable='true' align="center" header-align="center">
							<template #default="scope">
                                {{scope.row.type!=2?scope.row.myanswer:{'A':'对','B':'错'}[scope.row.myanswer]}}
							</template>
						</el-table-column>
                        <el-table-column label="正确答案" :resizable='true' align="center" header-align="center">
                            <template #default="scope">
                                <template v-if="scope.row.type<4">
                                    <span v-if="scope.row.type==2">{{scope.row.answer=='A'?'对':'错'}}</span>
                                    <span v-else>{{scope.row.answer}}</span>
                                </template>
                            </template>
                        </el-table-column>
						<el-table-column label="解析" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.analysis}}
							</template>
						</el-table-column>
						<el-table-column label="考试时间" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.addtime}}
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
		ref,
		nextTick,
		getCurrentInstance
	} from 'vue';
	import {
		useRoute,
		useRouter
	} from 'vue-router'
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	//基础信息
	const tableName = 'examfailrecord'
    const blockName = '考试'
	const formName = '错题本'
	const router = useRouter()
	const route = useRoute()
	//基础信息
	const listLoading = ref(false)
	const list = ref([])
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
	const table = ref(null)
	const listChange = (row) => {
		nextTick(() => {
			table.value.clearSelection()
			table.value.toggleRowSelection(row)
		})
	}
	const listQuery = ref({
		page: 1,
		limit: 20,
		sort: 'id',
		userid: context?.$toolUtil.storageGet('userid'),
		myscore: 0
	})
	const searchQuery = ref({})
	const selRows = ref([])
	//多选
	const handleSelectionChange = (e) => {
		selRows.value = e
	}
	//列表
	const getList = () => {
		listLoading.value = true
		let params = JSON.parse(JSON.stringify(listQuery.value))
		if (searchQuery.value.papername && searchQuery.value.papername != '') {
			params['papername'] = '%' + searchQuery.value.papername + '%'
		}
		if (searchQuery.value.questionname && searchQuery.value.questionname != '') {
			params['questionname'] = '%' + searchQuery.value.questionname + '%'
		}
		context?.$http({
			url: `examrecord/page`,
			method: 'get',
			params: params
		}).then(res => {
			listLoading.value = false
			list.value = res.data.data.list
			total.value = Number(res.data.data.total)
		})
	}
	//判断是否从个人中心跳转
	const centerType = ref(false)
	//返回
	const backClick = () => {
		router.push(`/index/${context?.$toolUtil.storageGet('frontSessionTable')}Center`)
	}
    const formatRichText = (str)=>{
        return str?str.replace(/^<p>|<\/p>$/g,''):''
    }
	const init = () => {
		if (route.query.centerType) {
			centerType.value = true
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