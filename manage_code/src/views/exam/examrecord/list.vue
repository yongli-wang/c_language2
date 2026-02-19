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
						<div class="search_btn_view">
							<el-button class="search_btn" type="primary" @click="searchClick()">搜索</el-button>
						</div>
					</el-form>
					<br>
					<div class="btn_view">
						<el-button class="other_btn" type="default" @click="exportClick" v-if="btnAuth('examrecord','导出')">导出</el-button>
						<el-button class="other_btn" type="default" @click="printClick" v-if="btnAuth('examrecord','打印')">打印</el-button>
					</div>
				</div>
			</div>
			<br>
			<el-table v-loading="listLoading" border :stripe='false' ref="table" :data="list">
				<el-table-column label="序号" width="120" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">{{ scope.$index + 1}}</template>
				</el-table-column>
				<el-table-column label="考生姓名" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						{{scope.row.username}}
					</template>
				</el-table-column>
				<el-table-column label="C语言题库名称" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						{{scope.row.papername}}
					</template>
				</el-table-column>
				<el-table-column label="考试得分" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						<el-tag type="success" v-if="scope.row.myscore>0">{{scope.row.myscore}}</el-tag>
						<el-tag type="danger" v-else>{{scope.row.myscore}}</el-tag>
					</template>
				</el-table-column>
				<el-table-column label="准确率" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						<el-tag type="success">{{(scope.row.accuracy*100).toFixed(2)}}%</el-tag>
					</template>
				</el-table-column>
				<el-table-column label="错误率" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						<el-tag type="danger">{{(100-scope.row.accuracy*100).toFixed(2)}}%</el-tag>
					</template>
				</el-table-column>
				<el-table-column label="操作" :resizable='true' :sortable='false' align="left" header-align="left">
					<template #default="scope">
						<el-button class="edit_btn" type="info" @click="infoClick(scope.row)" size="small">查看答卷</el-button>
                        <el-button class="edit_btn" v-if="btnAuth('examrecord','批卷')&&scope.row.ismark>0" type="primary" size="mini" @click="gradeClick(scope.row)">批卷</el-button>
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
        <el-dialog title="批卷" v-model="gradeVisible" fullscreen>
            <el-card v-for="(item,index) in gradeList" :key="index" style="width: 90%;margin: 10px auto">
              <div style="padding: 20px;box-sizing:border-box;border-bottom:1px solid #eee">
                {{index + 1}}、<span v-html="item.questionname"></span> （ {{item.score}} ）
                <el-tag type="success" v-if="item.type==0">单选题</el-tag>
                <el-tag type="warning" v-if="item.type==1">多选题</el-tag>
                <el-tag type="info" v-if="item.type==2">判断题</el-tag>
                <el-tag type="primary" v-if="item.type==3">填空题</el-tag>
                <el-tag type="danger" v-if="item.type==4">主观题</el-tag>
              </div>
              <div style="padding: 10px;box-sizing:border-box">
                考生答案：{{item.myanswer}}
              </div>
              <div style="padding: 10px;box-sizing:border-box" v-if="item.type!=4">
                正确答案：{{item.answer}}
              </div>
              <div style="padding: 20px;box-sizing:border-box">
                解析：{{item.analysis}}
              </div>
              <div style="padding: 20px;box-sizing:border-box;display:flex;align-items:center" v-if="item.type==4">
              评分：<el-input-number v-model="item.myscore" :min="0" :max="item.score"></el-input-number>
              </div>
            </el-card>
            <span slot="footer" class="dialog-footer">
                <el-button @click="gradeVisible=false">取 消</el-button>
                <el-button type="primary" @click="gradeSave">确 定</el-button>
            </span>
       </el-dialog>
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
	const tableName = 'examrecord'
	const formName = '考试记录'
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
		context?.$http({
			url: `examrecord/groupby`,
			method: 'get',
			params: params
		}).then(res => {
			listLoading.value = false
			list.value = res.data.data.list
			total.value = Number(res.data.data.total)
		})
	}
    getList()
	const formRef = ref(null)
	const formModelChange = () => {
		searchClick()
	}
	const infoClick = (row) => {
		nextTick(()=>{
			formRef.value.init(row)
		})
	}
    // 批卷
    const gradeList = ref([])
    const gradeVisible = ref(false)
    const gradeClick = (row)=>{
      context?.$http.get('examrecord/page',{
          params:{
            page:1,
            limit: 100,
            paperid: row.paperid,
            userid: row.userid
          }
      }).then(({data})=>{
        if(data&&data.code==0){
          data.data.list.forEach(item=>{
            if(item.type==4){
              item.myscore = 0
            }
          })
          gradeList.value = data.data.list
          gradeVisible.value = true
        }
      })
    }
    const gradeSave = ()=>{
      gradeList.value.forEach(item=>{
        updaterecord(item)
      })
      context?.$toolUtil.message('批卷成功', 'success')
      getList()
      gradeVisible.value = false
    }
    const updaterecord = (item)=>{
      item.ismark = 1
      context?.$http.post('examrecord/update',item)
    }
	//导出选中数据
	const exportClick = () => {
		import('@/utils/Export2Excel').then(excel => {
			const tHeader = [
				"考生姓名",
				"C语言题库名称",
				"总分",
			]
			const filterVal = [
				"username",
				"papername",
				"myscore",
			]
			excel.export_json_to_excel2(tHeader, list.value, filterVal, formName)
		})
	}
	//打印
	const printClick = () => {
		let data = []
		for (let x in list.value) {
			data.push({
				username: list.value[x].username,
				papername: list.value[x].papername,
				myscore: list.value[x].myscore,
			})
		}
		printJS({
			printable: data,
			properties: [{
					field: 'username',
					displayName: '考生姓名',
					columnSize: 1
				},
				{
					field: 'papername',
					displayName: 'C语言题库名称',
					columnSize: 1
				},
				{
					field: 'myscore',
					displayName: '总分',
					columnSize: 1
				},
			],
			type: 'json',
			header: formName,
			gridStyle: 'border: 1px solid #3971A5; text-align: center; padding: 6px 10px',
			gridHeaderStyle: 'color: #000; border: 1px solid #3971A5; padding: 6px 10px'
		})
	}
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