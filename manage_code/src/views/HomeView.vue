<template>
	<div class="home_view">
<div class="projectTitle">欢迎使用 {{projectName}}</div>

		<div class="countList">
			<el-collapse-transition v-if="btnAuth('ziyuanxinxi','首页总数')">
				<el-card v-show="countTypeList.closeziyuanxinxiCountType" class="count-item">
					<template #header>
						<div class="card_head_title">
							资源信息
						</div>
						<div class="card_head_right">
							<el-icon @click="countTypeClick('hiddenziyuanxinxiCountType')" class="showIcons"
								:class="countTypeList.hiddenziyuanxinxiCountType?'showIcons1':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="countTypeClick('closeziyuanxinxiCountType')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="count_item" v-show="countTypeList.hiddenziyuanxinxiCountType">
							<div class="count_title"><span>资源信息总数</span></div>
							<div class="count_num"><countTo :startVal="0" :endVal="ziyuanxinxiCount" :duration="1000"></countTo></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
			<el-collapse-transition v-if="btnAuth('fenlei','首页总数')">
				<el-card v-show="countTypeList.closefenleiCountType" class="count-item">
					<template #header>
						<div class="card_head_title">
							分类
						</div>
						<div class="card_head_right">
							<el-icon @click="countTypeClick('hiddenfenleiCountType')" class="showIcons"
								:class="countTypeList.hiddenfenleiCountType?'showIcons1':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="countTypeClick('closefenleiCountType')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="count_item" v-show="countTypeList.hiddenfenleiCountType">
							<div class="count_title"><span>分类总数</span></div>
							<div class="count_num"><countTo :startVal="0" :endVal="fenleiCount" :duration="1000"></countTo></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
			<el-collapse-transition v-if="btnAuth('youzhiziyuan','首页总数')">
				<el-card v-show="countTypeList.closeyouzhiziyuanCountType" class="count-item">
					<template #header>
						<div class="card_head_title">
							优质资源
						</div>
						<div class="card_head_right">
							<el-icon @click="countTypeClick('hiddenyouzhiziyuanCountType')" class="showIcons"
								:class="countTypeList.hiddenyouzhiziyuanCountType?'showIcons1':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="countTypeClick('closeyouzhiziyuanCountType')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="count_item" v-show="countTypeList.hiddenyouzhiziyuanCountType">
							<div class="count_title"><span>优质资源总数</span></div>
							<div class="count_num"><countTo :startVal="0" :endVal="youzhiziyuanCount" :duration="1000"></countTo></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
		</div>


<div class="row3">

		<div class="home_news">
			<div class="title">系统公告</div>
<div class="list">
    <div class="item" v-for="(item,index) in newsList" :key="index"  @click="newsDetailClick(item)">
        <div class="row1">
            <div class="t1">{{item.title}}</div>
            <div class="time">{{moment(item.addtime).format('YYYY-MM-DD')}}</div>
        </div>
        <div class="row2">{{item.introduction}}</div>
    </div>
</div>
		</div>
		<el-dialog v-model="newsDialog.visible" title="系统公告" :append-to-body="true" width="60%" class="home_newsDialog">
			<div class="newsTitle" style="text-align: center;font-size: 20px;padding: 0 0 20px;color:#000;font-weight: bold;">{{newsDialog.detail.title}}</div>
			<div class="newImg" v-if="newsDialog.detail.picture">
				<img :src="newsDialog.detail.imgUrl" style="width:100%;height: 100%;object-fit: cover;max-height: 200px;"/>
			</div>
			<div class="newContent">
				<span v-html="newsDialog.detail.content"></span>
			</div>
		</el-dialog>

</div>

		<div class="chartList">
			<el-collapse-transition v-if="btnAuth('fenlei','首页统计')">
				<el-card v-show="cardTypeList.closefenleiChartType1" class="chart-item">
					<template #header>
						<div class="card_head_title">
							分类
						</div>
						<div class="card_head_right">
							<el-icon @click="cardTypeClick('hiddenfenleiChartType1')" class="showIcons"
									 :class="cardTypeList.hiddenfenleiChartType1?'showIcons1':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="cardTypeClick('closefenleiChartType1')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="card_item" v-show="cardTypeList.hiddenfenleiChartType1">
							<div class="chart-title"><span>课程类型统计</span></div>
							<div id="fenleifenleiEchart1" class="Echart" style="width: 100%;height: 400px;"></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
		</div>


	</div>
</template>

<script setup>
	import {
		inject,
		nextTick,
		ref,
		getCurrentInstance,
		computed,
		onMounted,
	} from 'vue';
	import {
		useStore
	} from 'vuex';
	const moment = window.moment
	const store = useStore()
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const projectName = context.$project.projectName
	const user = computed(()=>store.getters['user/session'])
	//权限验证
	const btnAuth = (e,a)=>{
		return context?.$toolUtil.isAuth(e,a)
	}
	const newsList = ref([])
	const newsDialog = ref({
		visible:false,
		detail:{}
	})
	const getNewsList = () => {
		context.$http({
			url: 'news/list',
			method: 'get',
			params: {
				page: 1,
				limit: 6,
				sort: 'id',
				order: 'desc',
			}
		}).then(res => {
			newsList.value = res.data.data.list
			newsList.value.forEach(item => {
				item.imgUrl = context.$config.url + item.picture.split(',')[0]
			})
		})
	}
	const newsDetailClick = (item) => {
		newsDialog.value.detail = item
		newsDialog.value.visible = true
	}
	//获取列表数据
	getNewsList()
	import countTo from '@/components/count-to/vue-countTo.vue';
	const countTypeList = ref({
	})
	const getCountList=()=>{
		countTypeList.value.closeziyuanxinxiCountType = true
		countTypeList.value.hiddenziyuanxinxiCountType = true
		if(btnAuth('ziyuanxinxi','首页总数')){
			getziyuanxinxiCount()
		}
		countTypeList.value.closefenleiCountType = true
		countTypeList.value.hiddenfenleiCountType = true
		if(btnAuth('fenlei','首页总数')){
			getfenleiCount()
		}
		countTypeList.value.closeyouzhiziyuanCountType = true
		countTypeList.value.hiddenyouzhiziyuanCountType = true
		if(btnAuth('youzhiziyuan','首页总数')){
			getyouzhiziyuanCount()
		}
	}
	const ziyuanxinxiCount = ref(0)
	const getziyuanxinxiCount = () => {
		context?.$http({
			url:'ziyuanxinxi/count',
			method: 'get'
		}).then(res=>{
			ziyuanxinxiCount.value = res.data.data
		})
	}
	const fenleiCount = ref(0)
	const getfenleiCount = () => {
		context?.$http({
			url:'fenlei/count',
			method: 'get'
		}).then(res=>{
			fenleiCount.value = res.data.data
		})
	}
	const youzhiziyuanCount = ref(0)
	const getyouzhiziyuanCount = () => {
		context?.$http({
			url:'youzhiziyuan/count',
			method: 'get'
		}).then(res=>{
			youzhiziyuanCount.value = res.data.data
		})
	}
	const countTypeClick = (e) => {
		countTypeList.value[e] = !countTypeList.value[e]
	}
	//获取总数
	getCountList()
	const cardTypeClick = (e) =>{
		cardTypeList.value[e] = !cardTypeList.value[e]
		setTimeout(()=>{
			getChartList()
		},1000)
	}
	const cardTypeList = ref({
		closefenleiChartType1: true,
		hiddenfenleiChartType1: true,
	})
	//判断是否有统计图筛选权限
	const changeStatQuery = (arr)=>{
		if(!arr){	//不传限制条件，默认都可见
			return true
		}
		let role = localStorage.getItem('role')
		for(let x in arr){
			if(arr[x] == role) {
				return true
			}
		}
		return false
	}
	import '@/assets/js/echarts-theme'
	const getfenleiChart1 = () => {
		nextTick(async ()=>{
			var fenleiEchart1 = echarts.init(document.getElementById("fenleifenleiEchart1"),'theme');
			let params = {}
			context?.$http({
				url: "fenlei/group/fenlei?order=desc",
				method: "get",
				params
			}).then(obj=>{
				let res = obj.data.data
				let xAxis = [];
				let yAxis = [];
				let dataList = []
				for(let i=0;i<res.length;i++){
				    xAxis.push(res[i].fenlei);
				    yAxis.push(parseFloat((res[i].total)));
					dataList.push({
				        value: parseFloat((res[i].total)),
				        name: res[i].fenlei				    })
				}
				var option = {};
				option = {
    title: {
        show:false,
        text: '课程类型统计',
        left: 'center'
    },
    grid:{
        containLabel:true
    },
    tooltip: {
        trigger: 'item',
        formatter: '{b} : {c}'
    },
    xAxis: {
        data: xAxis,
        type: 'category',
        axisLabel: {
        "interval": 0,
        "rotate": 30
        }
    },
    yAxis: {
        type: 'value',
        "minInterval": 1
    },
    series:{
        data: yAxis,
        type: 'bar',
        colorBy:'data',
        barWidth: 40
    }
}
				fenleiEchart1.clear()
				// 使用刚指定的配置项和数据显示图表。
				fenleiEchart1.setOption(option);
				//根据窗口的大小变动图表
				fenleiEchart1.resize();
			})
		})
	}
	const getChartList = () => {
		if(btnAuth('fenlei','首页统计')){
			getfenleiChart1()
		}
	}
	//获取统计图数据
	getChartList()
</script>
<style lang="scss" scoped>
	// 首页盒子
	.home_view {
        background-image: url("http://clfile.zggen.cn/20250912/cea106bfe9ea4421a8f308b2292f81dd.png")!important;
	}

	.showIcons {
		transition: transform 0.3s;
		margin-right: 10px;
	}

	.showIcons1 {
		transform: rotate(-180deg);
	}
</style>
<style>
.condition-box {
	display: flex;
	gap: 10px;
	justify-content: center;
}

.condition-box>* {
	max-width: 300px;
}
.home_view {
    width: 100%;
    padding: 30px;
    background: url(http://clfile.zggen.cn/20250912/cea106bfe9ea4421a8f308b2292f81dd.png) no-repeat center top / 100% 100% !important;
    height: auto;
    min-height: 100vh;
}
/* 轮播图 */
.home_view .el-carousel{
    width: 100%;
    display: block;
    margin: 0 0 30px !important;
}
.home_view .el-carousel .el-carousel__container{
    height: 260px !important;
    
}
.home_view .el-carousel .el-carousel__container .el-carousel__item{
    border-radius: 20px 20px 40px 40px; 
}
.home_view .el-carousel .el-carousel__container .el-carousel__item img{
    border-radius: 20px 20px 40px 40px;
}

/* 标题 */
.home_view .projectTitle{
    font-size: 24px;
    color: #333;
    margin-bottom: 30px;
    text-align: center;
}

/* 统计 */
.home_view .countList {
    width: calc(100% + 20px);
    margin: 0 0 0 -10px;
    display: flex;
    flex-wrap: wrap;
}
.home_view .count-item {
    min-width: calc(25% - 20px);
    margin: 0 10px 22px;
    position: relative;
    border-radius: 10px;
    box-shadow: none;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border-width: 0px;
    border-style: solid;
    border-color: #c12a3130;
    text-align: left;
    padding: 0 0 0 60px;
    background: url(http://clfile.zggen.cn/20250911/479f424a257348edbed3a72e0d5d83e1.jpg) no-repeat right center / auto 100%,#fff;
    
}
.home_view .count-item:nth-child(1) {
    border-color: var(--theme30); 
}
.home_view .count-item:nth-child(2) {
    border-color: #f4603630; 
}
.home_view .count-item:nth-child(3) {
    border-color: #2b2d4230; 
}

.home_view .el-card__header {
    display: none;
}

.home_view .count_title {
    color: #666;
    font-size:16px;
}

.home_view .count_num {
    font-size: 30px;
    font-weight: 700;
    line-height: 60px;
}

.home_view .count-item:before {
    content:'';
    width: 48px;
    height: 48px;
    background-size:100% 100%;
    position: absolute;
    top: 30px;
    left: 20px;
    background-image: url(http://clfile.zggen.cn/20250827/ea7a861a7e0f45d881f6eec27b612562.png);
}
.home_view .count-item:nth-child(4n+1):before{
    background-image: url(http://clfile.zggen.cn/20250912/c39808993d4f4cf5943b282e3ca28dce.png);
}
.home_view .count-item:nth-child(4n+2):before{
    background-image: url(http://clfile.zggen.cn/20250912/c50a11c985854133bd902865fdebe1d5.png);
}
.home_view .count-item:nth-child(4n+3):before{
    background-image: url(http://clfile.zggen.cn/20250912/d65e309caabb4f3b89e5ced8d028b730.png);
}
.home_view .count-item:nth-child(4n+4):before{
    background-image: url(http://clfile.zggen.cn/20250912/2652d2793e4e495381a92a6e19f84af9.png);
}
.home_view .count-item:nth-child(4n+5):before{
    background-image: url(http://clfile.zggen.cn/20250827/dd12a8a518854106bf0da11b41665ed8.png);
}
.home_view .count-item:nth-child(4n+6):before{
    background-image: url(http://clfile.zggen.cn/20250827/bdf80e483ed6486eacbe97353992cdf0.png);
}

.home_view {
    padding: 30px;
    background: #fef7db;
}


/* 图表 */
.home_view .chartList {
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    margin-top: 30px;
}
.home_view .chartList .chart-item {
    flex: 1;
    min-width: 40%;
    border-radius: 16px;
    border: none !important;
    box-shadow: none !important;
}
.home_view .chartList .chart-item .chart-title{
     font-size: 24px;
     color: #333;
     font-weight:600;
     margin-bottom: 10px;
     background:url(http://clfile.zggen.cn/20250912/dd2cc598bb9b48c4bac00cb10d7f5560.png) no-repeat left center / 32px;
     padding: 0 0 0 40px;
     line-height: 40px;
}
.home_view .row3 {
    display: flex;
    margin-top: 30px;
    gap: 30px;
}
.home_view .el-carousel img {
    object-fit: cover;
}

.home_view .el-carousel {
    margin-bottom: 20px;
}

.home_newsDialog .newImg{
    text-align: center;
}
.home_newsDialog .newImg img{
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: auto;
}

.home-calendar{
    border: 0px solid #ddd;
    margin: 0px auto 0px;
    width: calc(50% - 10px);
    min-width: 480px;
    height: auto;
    background: url() no-repeat right top,#fff;
    border-radius: 16px;
    padding:10px 0px;
    flex:1;
}
.home-calendar .header{
    width: 100%;
    height: auto;
    background: none;
    padding: 0px 20px 0px 10px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    border-radius: 6px;
    border-width: 0px 0px 0px;
    border-style: solid;
    border-color: rgba(126, 96, 16, 0.1);
}
.home-calendar .header .btn{
  cursor: pointer;
  border: 0px solid rgb(153, 153, 153);
  padding: 0px 0px 0px 12px;
  align-items: center;
  color: rgb(102, 102, 102);
  font-weight: 600;
  border-radius: 4px;
  display: flex;
  width: auto;
  font-size: inherit;
  justify-content: space-between;
}
.home-calendar .header .title{
  padding: 0px 10px;
  font-size: 20px;
  align-items: center;
  justify-content: center;
  display: flex;
  color: rgb(51, 51, 51);
}
.home-calendar table{
  width: 100%;
  padding: 0px 0px 0px;
  height: auto;
  background: #fff;
}
.home-calendar tbody,.home-calendar thead{
  width: 100%;
}
.home-calendar tr{
  width: 100%;
  align-items: center;
  justify-content: center;
  display: flex;
}
.home-calendar th{
  align-items: center;
  flex: 1;
  display: flex;
  line-height: 40px;
  justify-content: center;
}
.home-calendar td{
  cursor: pointer;
  padding:16px 12px 16px;
  flex: 1;
  display: flex;
  justify-content: center;
  text-align: center;
}

.home-calendar .header .btn.lastYear,.home-calendar .header .btn.nextYear {
    display: none;
}

.home-calendar .btn.lastMonth {
    margin-left: auto;
}

.home-calendar:before {
    content: '日历';
    font-size: 24px;
    color: #333;
    line-height: 40px;
    font-weight: 600;
    display: block;
    padding: 0 20px 0 40px;
    background: url(http://clfile.zggen.cn/20250912/dd2cc598bb9b48c4bac00cb10d7f5560.png) no-repeat left center / 32px;
    margin: 0 0 0 20px;
}

.home-calendar .header .btn .text {
    display: none;
}

.home-calendar .lastMonth .iconfont {
    transform: rotate(180deg);
}

.home-calendar .iconfont {
    font-size: 16px;
    background: none;
    border-radius: 50%;
}
/*节日*/
.home-calendar td.festival{
  padding: 10px 5px;
  background: var(--theme50);
  border-radius:6px;
}
.home-calendar td.festival .text .old{
    white-space: nowrap;
}
/*今天*/
.home-calendar table td.today{
    padding: 10px 5px;
    background:var(--theme);
    color: #fff;
    border-radius: 6px;
}

.home_news {
    width: calc(50% - 10px);  
    padding: 20px 30px 10px;
    background: url() no-repeat right top,#fff;
    border-radius: 16px;
    height:auto;
    flex:2;
}

.home_news .title {
    font-size: 24px;
    color: #333;
    line-height: 40px;
    font-weight: 600;
    background: url(http://clfile.zggen.cn/20250912/dd2cc598bb9b48c4bac00cb10d7f5560.png) no-repeat left center / 32px;
    padding: 0 0 0 40px;
}

.home_news .list {
    width: 100%;
    margin: 10px 0 0;
}

.home_news .list .el-carousel{
    width: 100%;
}
.home_news .list .el-carousel .el-carousel__container{
    height: 320px !important;
}
.home_news .list .el-carousel .el-carousel__container .el-carousel__item img{
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.home_news .item {
    width: 100%;
    background: none;
    border-radius: 0px;
    border-bottom: 1px solid #eee;
    padding: 4px 4px 10px;
    margin-bottom: 10px;
}
.home_news .item:hover {
    cursor: pointer;
    background: #6fa385;
    color: #fff;
}

.home_news .item .row1 {
    width: 100%;
    display: flex;
    justify-content: space-between;
}

.home_news .item .row1 .t1 {
    width: 100%;
    font-size: 16px;
}

.home_news .item .row1 .time {
    font-size: 14px;
    color: #999;
    white-space: nowrap;
}
.home_news .item:hover .row1 .time{
    color: #fff;
}
.home_news .item .row2 {
    width: 100%;
    color: #666;
    margin-top: 10px;
    display: block;
    display:-webkit-box; 
    text-overflow:ellipsis; 
    overflow:hidden; 
    -webkit-box-orient:vertical; 
    -webkit-line-clamp:1;
}
.home_news .item:hover .row2{
    color: #fff;
}

.home_newsDialog .newImg img{
    max-height: 100%!important;
}
</style>