const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '学习求助管理',
					icon: '',
					child:[

						{
							name:'学习求助',
                            url:'/index/xuexiqiuzhuList'

						},
					]
				},
				{
					name: '资源信息管理',
					icon: '',
					child:[

						{
							name:'资源信息',
                            url:'/index/ziyuanxinxiList'

						},
					]
				},
				{
					name: '优质资源管理',
					icon: '',
					child:[

						{
							name:'优质资源',
                            url:'/index/youzhiziyuanList'

						},
					]
				},
				{
					name: '论坛交流',
					icon: '',
					child:[

						{
							name:'论坛交流',
                            url:'/index/forumList'

						},
					]
				},
				{
					name: '新闻资讯管理',
					icon: '',
					child:[

						{
							name:'系统公告',
                            url:'/index/newsList'

						},
					]
				},
				{
					name: '考试管理',
					icon: '',
					child:[

						{
							name:'C语言题库',
                            url:'/index/exampaperList'

						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: `C语言程序设计课程资源共享与交流平台`
        } 
    }
}
export default config
