import { createRouter, createWebHashHistory } from 'vue-router'
import index from '../views'
import home from '../views/pages/home.vue'

const routes = [{
		path: '/',
		redirect: '/index/home'
	},
	{
		path: '/index',
		component: index,
		children: [{
			path: 'home',
			component: home
		}
		, {
			path: 'newsList',
			component: ()=>import('@/views/pages/news/list')
		}
		, {
			path: 'syslogList',
			component: ()=>import('@/views/pages/syslog/list')
		}, {
			path: 'syslogDetail',
			component: ()=>import('@/views/pages/syslog/formModel')
		}, {
			path: 'syslogAdd',
			component: ()=>import('@/views/pages/syslog/formAdd')
		}
		, {
			path: 'yonghuList',
			component: ()=>import('@/views/pages/yonghu/list')
		}, {
			path: 'yonghuDetail',
			component: ()=>import('@/views/pages/yonghu/formModel')
		}, {
			path: 'yonghuAdd',
			component: ()=>import('@/views/pages/yonghu/formAdd')
		}
		, {
			path: 'yonghuCenter',
			component: ()=>import('@/views/pages/yonghu/center')
		}
		, {
			path: 'ziyuanxinxiList',
			component: ()=>import('@/views/pages/ziyuanxinxi/list')
		}, {
			path: 'ziyuanxinxiDetail',
			component: ()=>import('@/views/pages/ziyuanxinxi/formModel')
		}, {
			path: 'ziyuanxinxiAdd',
			component: ()=>import('@/views/pages/ziyuanxinxi/formAdd')
		}
        , {
            path: 'storeupList',
            component: ()=>import('@/views/pages/storeup/list')
        }
		, {
			path: 'jiaoshiList',
			component: ()=>import('@/views/pages/jiaoshi/list')
		}, {
			path: 'jiaoshiDetail',
			component: ()=>import('@/views/pages/jiaoshi/formModel')
		}, {
			path: 'jiaoshiAdd',
			component: ()=>import('@/views/pages/jiaoshi/formAdd')
		}
        , {
            path: 'forumList',
            component: ()=>import('@/views/pages/forum/list')
        }
        , {
            path: 'forumDetail',
            component: () => import('../views/pages/forum/detail')
        }
		, {
			path: 'forumTypeList',
			component: ()=>import('@/views/pages/forumType/list')
		}, {
			path: 'forumTypeDetail',
			component: ()=>import('@/views/pages/forumType/formModel')
		}, {
			path: 'forumTypeAdd',
			component: ()=>import('@/views/pages/forumType/formAdd')
		}
		, {
			path: 'forumReportList',
			component: ()=>import('@/views/pages/forumReport/list')
		}, {
			path: 'forumReportDetail',
			component: ()=>import('@/views/pages/forumReport/formModel')
		}, {
			path: 'forumReportAdd',
			component: ()=>import('@/views/pages/forumReport/formAdd')
		}
		, {
			path: 'xuexiqiuzhuList',
			component: ()=>import('@/views/pages/xuexiqiuzhu/list')
		}, {
			path: 'xuexiqiuzhuDetail',
			component: ()=>import('@/views/pages/xuexiqiuzhu/formModel')
		}, {
			path: 'xuexiqiuzhuAdd',
			component: ()=>import('@/views/pages/xuexiqiuzhu/formAdd')
		}
		, {
			path: 'fenleiList',
			component: ()=>import('@/views/pages/fenlei/list')
		}, {
			path: 'fenleiDetail',
			component: ()=>import('@/views/pages/fenlei/formModel')
		}, {
			path: 'fenleiAdd',
			component: ()=>import('@/views/pages/fenlei/formAdd')
		}
		, {
			path: 'popupRemindList',
			component: ()=>import('@/views/pages/popupRemind/list')
		}, {
			path: 'popupRemindDetail',
			component: ()=>import('@/views/pages/popupRemind/formModel')
		}, {
			path: 'popupRemindAdd',
			component: ()=>import('@/views/pages/popupRemind/formAdd')
		}
		, {
			path: 'sensitiveWordList',
			component: ()=>import('@/views/pages/sensitiveWord/list')
		}, {
			path: 'sensitiveWordDetail',
			component: ()=>import('@/views/pages/sensitiveWord/formModel')
		}, {
			path: 'sensitiveWordAdd',
			component: ()=>import('@/views/pages/sensitiveWord/formAdd')
		}
		, {
			path: 'youzhiziyuanList',
			component: ()=>import('@/views/pages/youzhiziyuan/list')
		}, {
			path: 'youzhiziyuanDetail',
			component: ()=>import('@/views/pages/youzhiziyuan/formModel')
		}, {
			path: 'youzhiziyuanAdd',
			component: ()=>import('@/views/pages/youzhiziyuan/formAdd')
		}
		, {
			path: 'exampaperList',
			component: ()=>import('@/views/pages/exam/exampaperList')
		}, {
			path: 'examrecordList',
			component: ()=>import('@/views/pages/exam/examrecordList')
		}, {
			path: 'examfailrecord',
			component: ()=>import('@/views/pages/exam/examfailrecord')
		}
		]
	},
	{
		path: '/login',
		component: ()=>import('../views/pages/login.vue')
	}
	,{
		path: '/yonghuRegister',
		component: ()=>import('@/views/pages/yonghu/register')
	}
	, {
		path: '/examination',
		component: ()=>import('@/views/pages/exam/examination')
	}
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
})
// 全局后置钩子，路由跳转后执行
router.afterEach(() => {
    // 滚动到顶部
    window.scrollTo(0, 0)
})

export default router
