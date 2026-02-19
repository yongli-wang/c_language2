<template>
	<div>
		<div class="center_view">
			<div>
				<div class="list_search_view">
					<el-form :model="searchQuery" class="search_form">
						<div class="search_view">
							<div class="search_label">
								C语言题库：
							</div>
							<div class="search_box">
								<el-input class="search_inp" v-model="searchQuery.papername" placeholder="C语言题库名称"
									 clearable>
								</el-input>
							</div>
						</div>
						<div class="search_view">
							<div class="search_label">
								题目：
							</div>
							<div class="search_box">
								<el-input class="search_inp" v-model="searchQuery.questionname" placeholder="题目名称"
									 clearable>
								</el-input>
							</div>
						</div>
						<div class="search_btn_view">
							<el-button class="search_btn" type="primary" @click="searchClick()">搜索</el-button>
						</div>
					</el-form>
					<br>
					<div class="btn_view">
						<el-button class="add_btn" type="success" @click="addClick"
							v-if="btnAuth('examquestion','新增')">新增</el-button>
						<el-button class="del_btn" type="danger" :disabled="selRows.length?false:true"
							@click="delClick(null)" v-if="btnAuth('examquestion','删除')">删除</el-button>
						<el-button class="other_btn" type="default" @click="exportClick" v-if="btnAuth('examquestion','导出')">导出</el-button>
						<el-button class="other_btn" type="default" @click="printClick" v-if="btnAuth('examquestion','打印')">打印</el-button>
					</div>
				</div>
			</div>
			<br>
			<el-table v-loading="listLoading" border :stripe='false' @selection-change="handleSelectionChange" ref="table"
				v-if="btnAuth('exampaper','查看')" :data="list" @row-click="listChange">
				<el-table-column :resizable='true' align="left" header-align="left" type="selection" width="55" />
				<el-table-column label="序号" width="120" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">{{ scope.$index + 1}}</template>
				</el-table-column>
				<el-table-column label="C语言题库名称" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						{{scope.row.papername}}
					</template>
				</el-table-column>
				<el-table-column label="题目名称" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						<span style="white-space: nowrap;overflow: hidden;" :title="scope.row.questionname">
							{{ formatRichText(scope.row.questionname) }}
						</span>
					</template>
				</el-table-column>
				<el-table-column label="分值" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						{{scope.row.score}}
					</template>
				</el-table-column>
				<el-table-column label="答案" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
                        <template v-if="scope.row.type==2">
                            {{scope.row.answer=='A'?'对':'错'}}
                        </template>
                        <template v-else>
                            {{scope.row.answer}}
                        </template>
					</template>
				</el-table-column>
				<el-table-column label="题目类型" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						<el-tag type="success" v-if="scope.row.type==0">单选题</el-tag>
						<el-tag type="warning" v-if="scope.row.type==1">多选题</el-tag>
						<el-tag type="danger" v-if="scope.row.type==2">判断题</el-tag>
						<el-tag type="info" v-if="scope.row.type==3">填空题</el-tag>
						<el-tag v-if="scope.row.type==4">主观题</el-tag>
					</template>
				</el-table-column>
				<el-table-column label="操作" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						<el-button class="view_btn" :type="'info'" @click="infoClick(scope.row.id)" size="small"
							v-if="btnAuth('examquestion','查看')">详情</el-button>
						<el-button class="edit_btn" :type="'primary'" @click="editClick(scope.row.id)" size="small"
							v-if="btnAuth('examquestion','修改')">修改</el-button>
						<el-button class="del_btn" :type="'danger'" @click="delClick(scope.row.id)" size="small"
							v-if="btnAuth('examquestion','删除')">删除</el-button>
					</template>
				</el-table-column>
			</el-table>
			<el-pagination
				background
				:layout="layouts.join(',')"
				:total="total" 
				:page-size="listQuery.limit"
                v-model:current-page="listQuery.page"
				prev-text="<"
				next-text=">"
				:hide-on-single-page="false"
				@size-change="sizeChange"
				@current-change="currentChange"  />
		</div>
		<formModel ref="formRef" @formModelChange="formModelChange"></formModel>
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
	import formModel from './formModel.vue'
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	//基础信息
	const tableName = 'examquestion'
	const formName = '题目'
	const route = useRoute()
	//基础信息
	const listLoading = ref(false)
	const list = ref([])
	//分页
	const total = ref(0)
	const layouts = ref(["total","prev","pager","next","sizes"])
	const sizeChange = (size) => {
		listQuery.value.limit = size
		getList()
	}
	const currentChange = (page) => {
		listQuery.value.page = page
		getList()
	}
	//分页
	//权限验证
	const btnAuth = (e, a) => {
		return context?.$toolUtil.isAuth(e, a)
	}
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
		order: 'desc'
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
		params['sort'] = 'id'
		params['order'] = 'desc'
		if (searchQuery.value.papername && searchQuery.value.papername != '') {
			params['papername'] = '%' + searchQuery.value.papername + '%'
		}
		if (searchQuery.value.questionname && searchQuery.value.questionname != '') {
			params['questionname'] = '%' + searchQuery.value.questionname + '%'
		}
		context?.$http({
			url: `${tableName}/page`,
			method: 'get',
			params: params
		}).then(res => {
			listLoading.value = false
			list.value = res.data.data.list
			total.value = Number(res.data.data.total)
		})
	}
	const formRef = ref(null)
	const formModelChange=()=>{
		searchClick()
	}
	const addClick = ()=>{
		formRef.value.init('','新增')
	}
	const editClick = (id=null)=>{
		if(id){
			formRef.value.init(id,'修改')
		}
	}
	const infoClick = (id=null)=>{
		if(id){
			formRef.value.init(id,'查看')
		}
	}
	//导出数据
	const exportClick = () => {
        let arr = list.value.map(item=>{
			item = JSON.parse(JSON.stringify(item))	//拷贝一份，防止改到引用对象
            item.options = item.options?JSON.parse(item.options):[]
            if(item.options.length){
                item.options = item.options.map(option=>{
                    return `${option.code}:${option.text}`
                }).join('；')
            }else{
                item.options = ''
            }
            return item
        })
		import('@/utils/Export2Excel').then(excel => {
			const tHeader = [
				"C语言题库名称",
				"题目名称",
				"题目类型",
				"选项",
				"分值",
				"正确答案",
				"解析",
			]
			const filterVal = [
				"papername",
				"questionname",
				"type",
				"options",
				"score",
				"answer",
				"analysis",
			]
			excel.export_json_to_excel2(tHeader, arr, filterVal, '题目')
		})
	}
	//打印
	const printClick = () => {
		let data = []
        list.value.forEach(item=>{
            let typeName = '';
            switch (item.type){
                case 0:typeName='单选题';break
                case 1:typeName='多选题';break
                case 2:typeName='判断题';break
                case 3:typeName='填空题';break
                case 4:typeName='主观题';break
            }
            let options = item.options?JSON.parse(item.options):[]
            if(options.length){
                options = options.map(option=>{
                    return `${option.code}:${option.text}`
                }).join('；')
            }else{
                options = ''
            }
			data.push({
				papername: item.papername,
				questionname: item.questionname,
                typeName: typeName,
				options: options,
				score: item.score,
				answer: item.answer,
				analysis: item.analysis,
			})
        })
		printJS({
			printable: data,
			properties: [{
					field: 'papername',
					displayName: 'C语言题库名称',
					columnSize: 1
				},
				{
					field: 'questionname',
					displayName: '题目名称',
					columnSize: 1
				},
				{
					field: 'typeName',
					displayName: '题目类型',
					columnSize: 1
				},
				{
					field: 'options',
					displayName: '选项',
					columnSize: 1
				},
				{
					field: 'score',
					displayName: '分值',
					columnSize: 1
				},
				{
					field: 'answer',
					displayName: '正确答案',
					columnSize: 1
				},
				{
					field: 'analysis',
					displayName: '解析',
					columnSize: 1
				},
			],
			type: 'json',
			header: '题目',
			gridStyle: 'border: 1px solid #3971A5; text-align: center; padding: 6px 10px',
			gridHeaderStyle: 'color: #000; border: 1px solid #3971A5; padding: 6px 10px'
		})
	}
	//删
	const delClick = (id) => {
		let ids = ref([])
		if (id) {
			ids.value = [id]
		} else {
			if (selRows.value.length) {
				for (let x in selRows.value) {
					ids.value.push(selRows.value[x].id)
				}
			} else {
				return false
			}
		}
		ElMessageBox.confirm(`是否删除选中${formName}`, '提示', {
			confirmButtonText: '是',
			cancelButtonText: '否',
			type: 'warning',
		}).then(() => {
			context?.$http({
				url: `${tableName}/delete`,
				method: 'post',
				data: ids.value
			}).then(res => {
				context.$message.success('删除成功')
                getList()
			})
		}).catch(_ => {})
	}
	const formatRichText = (str)=>{
		return str?str.replace(/^<p>|<\/p>$/g,''):''
	}
	const init = () => {
		getList()
	}
	init()
</script>

<style lang="scss" scoped>
	// 操作盒子
	.list_search_view {
		// 搜索盒子
		.search_form {
			// 搜索按钮盒子
			.search_btn_view {
				width: 20%;
				display: flex;
				padding: 0 20px;
			}
		}
	}
	// 表格样式
	.el-table {
		:deep(.el-table__body-wrapper) {
			tbody {
			}
		}
	}
</style>