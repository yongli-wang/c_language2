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
                    {{blockName}}：
				</div>
				<div class="search_box">
					<el-input class="search_inp" v-model="searchQuery.papername" placeholder="请输入"
						size="small" clearable>
					</el-input>
				</div>
			</div>
			<div class="search_btn_view">
				<el-button class="search_btn" type="primary" @click="searchClick">搜索</el-button>
			</div>
		</div>



				<div class="table_view">
					<el-table v-loading="listLoading" border :stripe='false' ref="table" :data="list">
						<el-table-column label="序号" width="120" :resizable='true' align="center" header-align="center">
							<template #default="scope">{{ scope.$index + 1}}</template>
						</el-table-column>
						<el-table-column label="考生姓名" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.username}}
							</template>
						</el-table-column>
						<el-table-column :label="blockName+'名称'" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.papername}}
							</template>
						</el-table-column>
						<el-table-column label="得分" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								<el-tag type="success" v-if="scope.row.myscore>0 && !scope.row.ismark">{{scope.row.myscore}}</el-tag>
								<el-tag type="danger" v-else-if="scope.row.myscore==0 && !scope.row.ismark">{{scope.row.myscore}}</el-tag>
                                <el-tag type="warning" v-else>批阅中</el-tag>
							</template>

						</el-table-column>
						<el-table-column label="准确率" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								<el-tag type="success">{{(scope.row.accuracy*100).toFixed(2)}}%</el-tag>
							</template>
						</el-table-column>
						<el-table-column label="错误率" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								<el-tag type="danger">{{(100-scope.row.accuracy*100).toFixed(2)}}%</el-tag>
							</template>
						</el-table-column>
						<el-table-column label="操作" class-name="operation-cell" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								<el-button class="viewExam_btn" :type="'primary'" @click="infoClick(scope.row)" size="small">查看答卷</el-button>
                                <el-button v-if="btnAuth('examrecord','批卷')&&scope.row.ismark>0" type="primary" size="mini" @click="gradeClick(scope.row)">
                                  批卷
                                </el-button>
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

    <formModel ref="formRef" @formModelChange="formModelChange"></formModel>
    <el-dialog title="批卷" v-model="gradeVisible" fullscreen>
        <el-card v-for="(item,index) in gradeList" :key="index" style="width: 90%;margin: 10px auto">
          <div style="padding: 20px;box-sizing:border-box;border-bottom:1px solid #eee">
            {{index + 1}}、{{item.questionname}} （ {{item.score}} ）            <el-tag type="success" v-if="item.type==0">单选题</el-tag>
            <el-tag type="warning" v-if="item.type==1">多选题</el-tag>
            <el-tag type="info" v-if="item.type==2">判断题</el-tag>
            <el-tag type="primary" v-if="item.type==3">填空题</el-tag>
            <el-tag type="danger" v-if="item.type==4">主观题</el-tag>
          </div>
          <div style="padding: 10px;box-sizing:border-box">
            考生答案：{{item.type!=2?item.myanswer:{'A':'对','B':'错'}[item.myanswer]}}
          </div>
          <div style="padding: 10px;box-sizing:border-box" v-if="item.type!=4">
            正确答案：{{item.type!=2?item.answer:{'A':'对','B':'错'}[item.answer]}}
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
	import formModel from './examrecordFormModel.vue'
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	//基础信息
	const tableName = 'examrecord'
    const blockName = '考试'
	const formName = '考试记录'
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
	const formRef = ref(null)
	const formModelChange = () => {
		searchClick()
	}
	const infoClick = (row) => {
		nextTick(() => {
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
      gradeList.value.forEach((item,i)=>{
        updaterecord(gradeList.value[i])
      })
      context?.$toolUtil.message('批卷成功', 'success')
      getList()
      gradeVisible.value = false
    }
    const updaterecord = (item)=>{
      item.ismark = 1
      context?.$http.post('examrecord/update',item)
    }
	//判断是否从个人中心跳转
	const centerType = ref(false)
	//返回
	const backClick = () => {
		router.push(`/index/${context?.$toolUtil.storageGet('frontSessionTable')}Center`)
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