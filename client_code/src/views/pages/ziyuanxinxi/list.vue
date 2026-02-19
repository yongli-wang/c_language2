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
					资源名称：
				</div>
				<div class="search_box">
					<el-input class="search_inp" v-model="searchQuery.ziyuanmingcheng" placeholder="资源名称"
						clearable>
					</el-input>
				</div>
			</div>
			<div class="search_btn_view">
				<el-button class="search_btn" @click="searchClick">搜索</el-button>
				<el-button class="add_btn" v-if="btnAuth('ziyuanxinxi','新增')" @click="addClick">新增</el-button>
			</div>
		</div>

        <div class="sort-wrapper">
            <el-button class="item click" @click="sortClick('clickNumber')" :class="{active:sortType=='clickNumber'}">
                <el-icon class="icon" v-if="sortType!='clickNumber'"><DCaret /></el-icon>
                <el-icon class="icon desc" v-else-if="sortOrder=='desc'"><SortDown /></el-icon>
                <el-icon class="icon asc" v-else><SortUp /></el-icon>
                点击量
            </el-button>
            <el-button class="item storeup" @click="sortClick('storeupNumber')" :class="{active:sortType=='storeupNumber'}">
                <el-icon class="icon" v-if="sortType!='storeupNumber'"><DCaret /></el-icon>
                <el-icon class="icon desc" v-else-if="sortOrder=='desc'"><SortDown /></el-icon>
                <el-icon class="icon asc" v-else><SortUp /></el-icon>
                收藏数
            </el-button>
            <el-button class="item thumbsup" @click="sortClick('thumbsupNumber')" :class="{active:sortType=='thumbsupNumber'}">
                <el-icon class="icon" v-if="sortType!='thumbsupNumber'"><DCaret /></el-icon>
                <el-icon class="icon desc" v-else-if="sortOrder=='desc'"><SortDown /></el-icon>
                <el-icon class="icon asc" v-else><SortUp /></el-icon>
                点赞数
            </el-button>
        </div>

		<div class="category_view">
			<div class="category" :class="categoryIndex==-1?'categoryActive':''" @click="categoryClick(-1)">全部
			</div>
			<div class="category" :class="categoryIndex==index?'categoryActive':''"
				v-for="(item,index) in categoryList" :key="index" @click="categoryClick(index)">{{item}}</div>
		</div>

                <div class="table_view">
					<el-table v-loading="listLoading" class="data_table" :data="list" border :row-style="{'cursor':'pointer'}"
						@row-click="tableDetailClick" :stripe='false'>
						<el-table-column :resizable='true' align="center" header-align="center" type="selection" width="55" />
						<el-table-column label="序号" width="120" :resizable='true' align="center" header-align="center">
							<template #default="scope">{{ (listQuery.page-1)*listQuery.limit+scope.$index + 1}}</template>
						</el-table-column>
						<el-table-column label="资源名称" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.ziyuanmingcheng}}
							</template>
						</el-table-column>
						<el-table-column label="资源简介" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.ziyuanjianjie}}
							</template>
						</el-table-column>
						<el-table-column label="资源视频" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								<el-button v-if="scope.row.ziyuanshipin" type="text" size="small" @click.stop="download(scope.row.ziyuanshipin)">预览</el-button>
								<el-button v-else disabled type="text" size="small">无</el-button>
							</template>
						</el-table-column>
						<el-table-column label="发布时间" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.fabushijian}}
							</template>
						</el-table-column>
						<el-table-column label="评论数" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.discussNumber}}
							</template>
						</el-table-column>
						<el-table-column label="分类" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.fenlei}}
							</template>
						</el-table-column>
						<el-table-column label="用户账号" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.yonghuzhanghao}}
							</template>
						</el-table-column>
						<el-table-column label="用户姓名" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.yonghuxingming}}
							</template>
						</el-table-column>
						<el-table-column label="点击次数" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.clickNumber}}
							</template>
						</el-table-column>
						<el-table-column label="语法说明" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.yufashuoming}}
							</template>
						</el-table-column>
						<el-table-column label="核心语法" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.hexinyufa}}
							</template>
						</el-table-column>
						<el-table-column label="审核回复" v-if="centerType" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								{{scope.row.shhf}}
							</template>
						</el-table-column>
						<el-table-column label="审核状态" v-if="centerType" :resizable='true' align="center" header-align="center">
							<template #default="scope">
								<el-tag type="success" v-if="scope.row.sfsh=='是'">通过</el-tag>
								<el-tag type="danger" v-if="scope.row.sfsh=='否'">未通过</el-tag>
								<el-tag type="warning" v-if="scope.row.sfsh=='待审核'">待审核</el-tag>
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

    <el-dialog v-model="preViewVisible" :title="'查看大图'" width="40%" destroy-on-close>
        <div style="text-align:center">
            <img :src="preViewUrl" style="max-width: 100%;" alt="">
        </div>
    </el-dialog>
</template>

<script setup>
	import {
		ref,
		getCurrentInstance,
		nextTick,
        computed,
        inject,
	} from 'vue';
    const moment = window.moment
	import {
		useRoute,
		useRouter
	} from 'vue-router';
    import {
        useStore
    } from 'vuex';
    const store = useStore()
    const user = computed(()=>store.getters['user/session'])
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const router = useRouter()
	const route = useRoute()
    const baseUrl = ref(context.$config.url)
	//基础信息
	const tableName = 'ziyuanxinxi'
	const formName = '资源信息'
	//基础信息
	const breadList = ref([{
		name: formName
	}])
	const list = ref([])
	const listQuery = ref({
		page: 1,
		limit: 20,
	})
	const total = ref(0)
	const listLoading = ref(false)
	//权限验证
	const btnAuth = (e,a)=>{
		if(centerType.value){
			return context?.$toolUtil.isBackAuth(e,a)
		}else{
			return context?.$toolUtil.isAuth(e,a)
		}
	}
	const addClick = () => {
		router.push('/index/ziyuanxinxiAdd')
	}
	//判断是否从个人中心跳转
	const centerType = ref(false)
	//返回
	const backClick = () => {
		router.push(`/index/${context?.$toolUtil.storageGet('frontSessionTable')}Center`)
	}
	//搜索
	const searchQuery = ref({})
	//下拉列表
	const searchClick = async() => {
		listQuery.value.page = 1
		getList()
	}
	//分页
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
    const sortType = ref('')
    const sortOrder = ref('')
    const sortClick = (type)=>{
        if(sortType.value==type && sortOrder.value=='asc'){
            sortType.value = ''
            sortOrder.value = ''
        }else if(sortType.value==type && sortOrder.value=='desc'){
            sortOrder.value = 'asc'
        }else{
            sortType.value = type
            sortOrder.value = 'desc'
        }
        getList()
    }
	//列表
	const getList = () => {
		listLoading.value = true
		let params = JSON.parse(JSON.stringify(listQuery.value))
		if (categoryIndex.value != -1) {
			params.fenlei = categoryList.value[categoryIndex.value]
		}
		if(searchQuery.value.ziyuanmingcheng&&searchQuery.value.ziyuanmingcheng!=''){
			params.ziyuanmingcheng = '%' + searchQuery.value.ziyuanmingcheng + '%'
		}
        params['sort'] = 'fabushijian';
        params['order'] = 'desc';
		if(!centerType.value){
			params['sfsh'] = '是';
		} 
        if(sortType.value){
            params['sort'] = sortType.value
            params['order'] = sortOrder.value
        }
		context?.$http({
			url: `${tableName}/${centerType.value?'page':'list'}`,
			method: 'get',
			params: params
		}).then(res => {
			listLoading.value = false
			list.value = res.data.data.list
			total.value = Number(res.data.data.total)
		})
	}
	//分类
	const categoryList = ref([])
	const categoryIndex = ref(-1)
	const getCategoryList = () => {
		context?.$http({
			url: 'option/fenlei/fenlei',
			method: 'get',
		}).then(res => {
			categoryList.value = res.data.data
		})
	}
	const categoryClick = (index) => {
		listQuery.value.page = 1
		categoryIndex.value = index
		getList()
	}
	const tableDetailClick = (row) => {
		router.push(`${tableName}Detail?id=` + row.id + (centerType.value?'&&centerType=1':''))
	}
	//下载文件
	const download = (file) =>{
		if(!file){
			context?.$toolUtil.message('文件不存在','error')
		}
		const a = document.createElement('a');
		a.style.display = 'none';
		a.setAttribute('target', '_blank');
		file && a.setAttribute('download', file);
		a.href = context?.$config.url + file;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
	}
	// 查看大图
	const preViewUrl = ref('')
	const preViewVisible = ref(false)
	const preViewClick = (url) =>{
		preViewUrl.value = url
		preViewVisible.value = true
	}
	const init = async() => {
		if(route.query.centerType){
			centerType.value = true
		}
        if(context.$toolUtil.storageGet('frontToken') && !user.value.id){
            await store.dispatch("user/getSession")
        }
		getCategoryList()
		getList()
	}
	init()
</script>
<style lang="scss" scoped>
</style>