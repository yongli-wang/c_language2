<template>
    <div class="home_box">



			<!-- 资源信息推荐 -->
            <div class="recomList_view">
  <div class="title-row">
    <div class="tableName">
      <span>资源信息 推荐</span>
    </div>
    <div class="more" @click="moreClick('ziyuanxinxi')" style="cursor: pointer"><span>查看更多</span></div>
  </div>

  <div class="list">
    <div v-for="(item, index) in ziyuanxinxiRecomList" @click="detailClick('ziyuanxinxi',item.id)" class="item" style="cursor: pointer">
        <div class="img-box" >
            <img v-if="item.imgUrls" :src="item.imgUrls[0]" alt="" />
        </div>
      
      <div class="content">
<div class="title">{{item.ziyuanmingcheng}}</div>
<div class="title">资源简介：{{item.ziyuanjianjie}}</div>

        <div class="num-row">
<div class="thumbsupnum">
	<span class="iconfont icon-thumb-up-line1"></span>
	<div class="num">{{item.thumbsupNumber}}</div>
</div>

<div class="storeupnum">
	<span class="iconfont icon-likeline4"></span>
	<div class="num">{{item.storeupNumber}}</div>
</div>

<div class="clicknum">
	<span class="iconfont icon-sousuo5"></span>
	<div class="num">{{item.clickNumber}}</div>
</div>

        </div>

      </div>
    </div>
  </div>
            </div>


			<!-- 系统公告 -->
			<div class="newsList_view">
  <div class="list">
    <template v-for="(item, index) in newsList">
      <div class="left" v-if="index == 0" @click="newsDetailClick(item)" style="cursor: pointer">
        <el-carousel>
          <el-carousel-item v-for="item in item.imgUrls" :key="item">
            <img :src="item" alt="" />
          </el-carousel-item>
        </el-carousel>
        <div class="title-row">
          <div class="title">{{ item.title }}</div>
          <div class="intro text-two-row">{{ item.introduction }}</div>
          <div class="date">{{ moment(item.addtime).format('YYYY-MM-DD') }}</div>
        </div>
      </div>
    </template>
    <div class="right">
        <div class="header-row">
    <div class="tableName">
      <span>系统公告</span>
    </div>
    <div class="more" @click="moreClick('news')" style="cursor: pointer"><span>查看更多 ></span></div>
  </div>
      <template v-for="(item, index) in newsList">
        <div v-if="index > 0" class="item" @click="newsDetailClick(item)" style="cursor: pointer">
          <div class="title">{{ item.title }}</div>
          <div class="intro text-two-row">{{ item.introduction }}</div>
          <div class="date">{{ moment(item.addtime).format('YYYY-MM-DD') }}</div>
        </div>
      </template>
    </div>
  </div>
			</div>




    </div>
    <formModel ref="newsFormModelRef"></formModel>
</template>

<script setup>
	import {
		ref,
        computed,
		getCurrentInstance
	} from 'vue';
    const moment = window.moment
	import {
		useRouter
	} from 'vue-router';
    import {
        useStore
    } from 'vuex';
    const store = useStore()
    const user = computed(()=>store.getters['user/session'])
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const router = useRouter()
    const baseUrl = ref(context.$config.url)
	//资源信息推荐
	const ziyuanxinxiRecomCategorys = ref([])
	const ziyuanxinxiRecom_index = ref(-1)
	const getziyuanxinxiRecomCategorys = () => {
		context?.$http({
			url: 'option/fenlei/fenlei',
			method: 'get',
		}).then(res => {
			ziyuanxinxiRecomCategorys.value = res.data.data
            ziyuanxinxiRecomCategorys.value = ziyuanxinxiRecomCategorys.value.splice(0,10)
		})
	}
	getziyuanxinxiRecomCategorys()
	const ziyuanxinxiRecomCategoryChange = (index)=>{
		ziyuanxinxiRecom_index.value = index
		getziyuanxinxiRecomList()
	}
	const ziyuanxinxiRecomList = ref([])
	const getziyuanxinxiRecomList = () => {
		let autoSortUrl = 'ziyuanxinxi/autoSort'
		if(context?.$toolUtil.storageGet('frontToken')){
			autoSortUrl = "ziyuanxinxi/autoSort2"
		}
		let params = {
			sfsh: '是',
			page: 1,
			limit: 6,
		}
		if(ziyuanxinxiRecom_index.value>=0){
            params.fenlei = ziyuanxinxiRecomCategorys.value[ziyuanxinxiRecom_index.value]
		}
		context?.$http({
			url: autoSortUrl,
			method: 'get',
			params: params
		}).then(res => {
			ziyuanxinxiRecomList.value = res.data.data.list
		})
	}
	//系统公告弹窗
	import formModel from './news/formModel'
	const newsFormModelRef = ref(null)
	//系统公告
	const newsList = ref([])
	const getNewsList = () => {
		context?.$http({
			url: 'news/list',
			method: 'get',
			params:{
				page:1,
				limit: 5,
                sort:'id',
                order:'desc',
			}
		}).then(res=>{
			newsList.value = res.data.data.list
			newsList.value.forEach(item=>{
                let urls = item.picture.split(',')
                item.imgUrls = urls.map(url=>{
                    if(isHttp(url)){
                        return url
                    }else{
                        return baseUrl.value+url
                    }
                })
			})
		})
	}
	const newsDetailClick = (item) => {
		if (item && item.id){
			newsFormModelRef.value.init(item.id)
		}
	}
	//判断图片链接是否带http
	const isHttp = (str) => {
        return str && str.substr(0,4)=='http';
    }
	//跳转详情
	const detailClick = (table,id) => {
		router.push(`/index/${table}Detail?id=${id}`)
	}
	const moreClick = (table) => {
		router.push(`/index/${table}List`)
	}
	const init = () => {
		//资源信息推荐
		getziyuanxinxiRecomList()
		//系统公告
		getNewsList()
	}
	init()
</script>

<style lang="scss">
.home_box {
    width: 100%;
    margin: 0 auto;
    padding: 30px 0;
    background: #EBE9EE;
}
.recomList_view {
    position: relative;
    width: 100%;
    max-width: 1200px;
    margin: 30px auto 0;
}
.recomList_view .title-row{display: flex;justify-content: space-between;align-items: center;margin-bottom: 20px;width: 100%;height: 56px;border: 1px solid #000;border-radius: 20px;padding: 0 60px;font-weight: 600;background: url(http://clfile.zggen.cn/20251225/e0633deec9564cdc999ed4e263da8857.png) no-repeat 20px center;}
.recomList_view .tableName {
    text-align: left;
    font-size: 26px;
    letter-spacing: 1px;
}
.recomList_view .tableName span{
    padding:0 0 6px;
}

.recomList_view .list {
    width: 100%;
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
    margin-top: 30px;
}

.recomList_view .list .item {
    width: calc(33.33% - 10px);
    overflow: hidden;
    background: #fff;
    box-shadow:0px 4px 6px -3px #999;
    display: flex;
    border-radius: 10px 10px 10px 10px;
    gap: 10px;

    &:hover{
        img{
            transform:scale(1.05);
        }
    }
}

.recomList_view .img-box{
    background: url(http://clfile.zggen.cn/20251225/636b5b88079349d5b329cb88279cef33.png) no-repeat center / 100% 100%;
    width: 190px;
    flex: none;
    padding: 10px 30px 10px 10px;
}
.recomList_view .item img {
    width: 100%;
    height: 242px;
    object-fit: cover;
    border-radius: 10px;
    transition: transform 0.3s linear;
}

.recomList_view .thumbsupnum,.recomList_view  .storeupnum,.recomList_view .clicknum {
    display: flex;
    align-items: center;
    gap: 6px;
}

.recomList_view .categoryList .item {
    background: #f0f0f0;
    padding: 10px 20px;
    text-align: center;
    min-width: 100px;
}

.recomList_view .el-carousel {
    height: 100%;
}

.recomList_view .el-carousel img {
    height: 100%;
}

.recomList_view .el-carousel__container {
    height: 100%;
}

.recomList_view .content {
    width: 100%;
    padding: 14px 0;
    display: flex;
    flex-wrap: wrap;
}
.recomList_view .content .title{
    width: 100%;  
}
.recomList_view .price {
    width: 100%;
    text-align: left;
    color: #b4102c;
    font-weight: 600;
    line-height: 1.5;
    margin: 5px 0 0 0;
    order: 5;
}
.recomList_view .price .number {
    font-size: 16px;
}


.recomList_view .num-row {
    display: flex;
    flex-wrap: wrap;
    margin-top: 10px;
    order:8;
}

.recomList_view .thumbsupnum {
    color: #ff3d00;
    margin-right: 10px;
}

.recomList_view .storeupnum {
    color: #ff8400;
    margin-right: 10px;
}

.recomList_view .clicknum {
    color: #ff0015;
    margin-right: 10px;
}

.recomList_view .more {
}
.recomList_view .more span{
}

.newsList_view {
  width: 100%;
  max-width: 1200px;
  margin: 30px auto 0;
}

.newsList_view .header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  background: url(http://clfile.zggen.cn/20251225/27638c8ef29447e6bd7af2b2d2c013b8.png) no-repeat center center / 100% 100%;
  padding-bottom: 6px;
  width: 100%;
  height: 56px;
  padding: 0 20px 0 80px;
}
.newsList_view .tableName {
  text-align: left;
  font-size: 26px;
  letter-spacing: 1px;
  position: relative;
  color: #000;
  font-weight: 600;
}
.newsList_view .more {
  width: 135px;
  height: 30px;
  color: #000000;
  line-height: 30px;
  padding-left: 20px;
  background: url(http://clfile.zggen.cn/20251223/1a522fb5b8854df1972d36f114488e9e.png) no-repeat center / 100% 100%;
}
.newsList_view .more span {
  color: inherit;
}

.newsList_view .list {
  margin-top: 30px;
  display: flex;
  gap: 20px;
}

.newsList_view .left {
  width: 40%;
  position: relative;
  flex-shrink: 0;
  order: 1;
  background: var(--btn-bg-color-);
  padding: 20px;
}

.newsList_view .left img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.newsList_view .left .title-row {
  position: absolute;
  bottom: 20px;
  width: calc(100% - 40px);
  background: rgba(0, 0, 0, 0.4);
  color: #fff;
  padding: 14px;
}

.newsList_view .right {
    flex: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.newsList_view .item {
flex: auto;
  background: #f0f0f0;
  padding: 10px;
  &:hover{
    background: var(--btn2-bg-color-);
  }
}

.newsList_view .right .title {
  font-size: 16px;
}

.newsList_view .right .date {
  text-align: right;
  color: #999;
}

.newsList_view .el-carousel {
  height: 100%;
}

.newsList_view .el-carousel__container {
  height: 100%;
}

</style>