import {
	createRouter,
	createWebHashHistory
} from 'vue-router'
import login from '@/views/login.vue'
import index from '@/views/index.vue'
import HomeView from '@/views/HomeView.vue'
export const routes = [{
		path: '/login',
		name: 'login',
        meta: { title: '登录' },
		component: login
	},{
		path: '/',
		name: '首页',
        meta: { title: '首页' },
		component: index,
		children: [{
			path: '/',
			name: 'home',
			component: HomeView,
			meta: {
				affix: true,
                title: '首页'
			}
		}, {
			path: '/updatepassword',
			name: 'updatepassword',
            meta: { title: '修改密码' },
			component: () => import('../views/updatepassword.vue')
		}

		,{
			path: '/usersCenter',
			name: 'usersCenter',
            meta: { title: '管理员个人中心' },
			component: ()=>import('@/views/users/center')
		}
		,{
			path: '/jiaoshiCenter',
			name: 'jiaoshiCenter',
            meta: { title: '教师个人中心' },
			component: ()=>import('@/views/jiaoshi/center')
		}
		,{
			path: '/news',
			name: 'news',
            meta: { title: '系统公告' },
			component: ()=>import('@/views/news/list')
		}
		,{
			path: '/discussxuexiqiuzhu',
			name: 'discussxuexiqiuzhu',
            meta: { title: '学习求助评论-评论' },
			component: ()=>import('@/views/discussxuexiqiuzhu/list')
		}
		,{
			path: '/examquestion',
			name: 'examquestion',
            meta: { title: '试题管理' },
			component: ()=>import('@/views/exam/examquestion/list')
		}
		,{
			path: '/forumReport',
			name: 'forumReport',
            meta: { title: '论坛举报' },
			component: ()=>import('@/views/forumReport/list')
		}
		,{
			path: '/forumType',
			name: 'forumType',
            meta: { title: '论坛类型' },
			component: ()=>import('@/views/forumType/list')
		}
		,{
			path: '/ziyuanxinxi',
			name: 'ziyuanxinxi',
            meta: { title: '资源信息' },
			component: ()=>import('@/views/ziyuanxinxi/list')
		}
		,{
			path: '/jiaoshi',
			name: 'jiaoshi',
            meta: { title: '教师' },
			component: ()=>import('@/views/jiaoshi/list')
		}
		,{
			path: '/exampaper',
			name: 'exampaper',
            meta: { title: 'C语言题库' },
			component: ()=>import('@/views/exampaper/list')
		}
		,{
			path: '/storeup',
			name: 'storeup',
            meta: { title: '我的收藏' },
			component: ()=>import('@/views/storeup/list')
		}
		,{
			path: '/users',
			name: 'users',
            meta: { title: '管理员' },
			component: ()=>import('@/views/users/list')
		}
		,{
			path: '/forum',
			name: 'forum',
            meta: { title: '论坛交流' },
			component: ()=>import('@/views/forum/list')
		}
		,{
			path: '/fenlei',
			name: 'fenlei',
            meta: { title: '分类' },
			component: ()=>import('@/views/fenlei/list')
		}
		,{
			path: '/sensitiveWord',
			name: 'sensitiveWord',
            meta: { title: '敏感词' },
			component: ()=>import('@/views/sensitiveWord/list')
		}
		,{
			path: '/xuexiqiuzhu',
			name: 'xuexiqiuzhu',
            meta: { title: '学习求助' },
			component: ()=>import('@/views/xuexiqiuzhu/list')
		}
		,{
			path: '/youzhiziyuan',
			name: 'youzhiziyuan',
            meta: { title: '优质资源' },
			component: ()=>import('@/views/youzhiziyuan/list')
		}
		,{
			path: '/yonghu',
			name: 'yonghu',
            meta: { title: '用户' },
			component: ()=>import('@/views/yonghu/list')
		}
		,{
			path: '/discussziyuanxinxi',
			name: 'discussziyuanxinxi',
            meta: { title: '资源信息评论-评论' },
			component: ()=>import('@/views/discussziyuanxinxi/list')
		}
		,{
			path: '/popupRemind',
			name: 'popupRemind',
            meta: { title: '弹窗提醒' },
			component: ()=>import('@/views/popupRemind/list')
		}
		,{
			path: '/examquestionbank',
			name: 'examquestionbank',
            meta: { title: '试题库管理' },
			component: ()=>import('@/views/exam/examquestionbank/list')
		}
		, {
			path: '/exampaperlist',
			name: 'exampaperlist',
            meta: { title: '考试列表' },
			component: ()=>import('@/views/exam/exampaperlist/list')
		}, {
			path: '/examrecord',
			name: 'examrecord',
            meta: { title: '考试记录' },
			component: ()=>import('@/views/exam/examrecord/list')
		}, {
			path: '/examfailrecord',
			name: 'examfailrecord',
            meta: { title: '错题本' },
			component: ()=>import('@/views/exam/examfailrecord/list')
		}
		]
	},
	{
		path: '/jiaoshiRegister',
		name: 'jiaoshiRegister',
        meta: { title: '教师注册' },
		component: ()=>import('@/views/jiaoshi/register')
	},
	{
		path: '/examination',
		name: 'examination',
        meta: { title: '考试' },
		component: ()=>import('@/views/exam/exampaperlist/examination')
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
