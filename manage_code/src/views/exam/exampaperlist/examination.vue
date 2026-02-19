<template>
	<div class="exam_view">
<div class="exam_top">
    <div class="examTopLeft">{{examDetail.name}}(共{{questionList.length}}题)</div>
    <div class="examTopCenter">剩余时间{{remainingTime}}</div>
    <div class="examTopRight">
        				<el-button class="exit" @click="leaveExam">退出考试</el-button>

    </div>
</div>
		<div v-if="endType" class="score_view">
			<div class="score_item" v-if="ismark">
				考试成绩：<span class="score_num">{{scoreChange()}}</span>
			</div>
            <div class="score_item" v-else>
                已完成，等待批阅
            </div>
			<div class="btn_view">
				<el-button class="end" type="danger" @click="endExam">结束考试</el-button>
			</div>
		</div>

<div class="examContent">
    		<div class="question_list" v-if="questionList.length&&!endType">
			<div class="question">
				<div class="questionTitle">
					{{currentIndex + 1}}、<span v-html="questionList[currentIndex].questionname"></span>
					<el-tag type="success" v-if="questionList[currentIndex].type==0">单选题</el-tag>
					<el-tag type="warning" v-if="questionList[currentIndex].type==1">多选题</el-tag>
					<el-tag type="danger" v-if="questionList[currentIndex].type==2">判断题</el-tag>
					<el-tag type="info" v-if="questionList[currentIndex].type==3">填空题</el-tag>
					<el-tag v-if="questionList[currentIndex].type==4">主观题</el-tag>
				</div>
				<div class="optionList"
					v-if="questionList[currentIndex].type==0||questionList[currentIndex].type==1">
					<div class="option" v-for="(items,indexs) in questionList[currentIndex].optionList"
						:key="index">
						{{codeChange(indexs)}}：{{items.text}}
					</div>
				</div>
				<div class="answer" v-if="!submitType">
					<el-select
						v-if="questionList[currentIndex].type==2||questionList[currentIndex].type==0"
						v-model="questionList[currentIndex].myanswer" placeholder="输入答案">
						<el-option v-if="questionList[currentIndex].type==0"
							v-for="(items,indexs) in questionList[currentIndex].optionList"
							:label="codeChange(indexs)" :value="codeChange(indexs)"></el-option>
                        <template v-if="questionList[currentIndex].type==2">
                            <el-option label="对" value="A"></el-option>
                            <el-option label="错" value="B"></el-option>
                        </template>
					</el-select>
					<el-select v-else-if="questionList[currentIndex].type==1"
						v-model="questionList[currentIndex].myanswers" placeholder="输入答案" multiple
						@change="(e)=>type1Change(e)">
						<el-option v-for="(items,indexs) in questionList[currentIndex].optionList"
							:label="codeChange(indexs)" :value="codeChange(indexs)"></el-option>
					</el-select>
					<el-input v-else-if="questionList[currentIndex].type==4" class="answer_textarea" type="textarea"
							  v-model="questionList[currentIndex].myanswer" placeholder="请输入"></el-input>
					<el-input v-else class="answer_inp" v-model="questionList[currentIndex].myanswer" placeholder="输入答案"></el-input>
				</div>
				<div class="answer" v-else>
					<template v-if="questionList[currentIndex].type!=4">
						<el-tag type="success"
								v-if="questionList[currentIndex].answer==questionList[currentIndex].myanswer"
								size="large">答案正确</el-tag>
						<el-tag type="danger"
								v-if="questionList[currentIndex].answer!=questionList[currentIndex].myanswer"
								size="large">答案错误</el-tag>
					</template>
					我的答案：{{questionList[currentIndex].type!=2?questionList[currentIndex].myanswer:{'A':'对','B':'错'}[questionList[currentIndex].myanswer]}}
				</div>
				<el-collapse v-if="submitType" model-value="1" class="analysis_view">
					<el-collapse-item title="查看解析" name="1">
						<div class="right_view" v-if="questionList[currentIndex].type!=4">
                            正确答案：{{questionList[currentIndex].type!=2?questionList[currentIndex].answer:{'A':'对','B':'错'}[questionList[currentIndex].answer]}}
                        </div>
						<div class="analysis">解析：{{questionList[currentIndex].analysis}}</div>
					</el-collapse-item>
				</el-collapse>
			</div>
		</div>

    <div>
        			<div class="btn_view" v-if="questionList.length&&!endType">
				<el-button class="submit" type="success" v-if="!submitType" @click="saveClick">提交</el-button>
				<el-button class="next" type="warning" v-if="submitType" @click="nextClick">下一题</el-button>
			</div>

    </div>
</div>
	</div>
</template>

<script setup>
	import {
		ref,
		nextTick,
		getCurrentInstance,
		computed,
        onUnmounted
	} from 'vue';
	import {
		useRoute,
		useRouter
	} from 'vue-router'
	const moment = window.moment
	import { useStore } from 'vuex'
	const store = useStore()
	const route = useRoute()
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const projectName = context.$project.projectName
	//初始化
	const id = ref(0)
	const init = () => {
		if (route.query.id) {
			id.value = route.query.id
			getSession()
			getExamination()
			getQuestionList()
		}
	}
	//获取用户信息
	const user = ref({})
	const getSession = () => {
		context?.$http({
			url: `${context?.$toolUtil.storageGet('sessionTable')}/session`,
			method: 'get'
		}).then(res => {
			user.value = res.data.data
		})
	}
	//获取试卷详情
	const examDetail = ref({})
	const examTime = ref(0)
	const timeInter = ref(null)
	const getExamination = () => {
		context?.$http({
			url: `exampaper/info/${id.value}`,
			method: 'get'
		}).then(res => {
			examDetail.value = res.data.data
			examTime.value = Number(res.data.data.time * 60)
			timeInter.value = setInterval(() => {
				examTime.value--
			}, 1000)
		})
	}
    const remainingTime = computed(() => {
      if(!examTime.value)return "0秒"
      let time = examTime.value
      if (time) {
        if (time > 60 && time < 3600) {
          time =`${parseInt(time / 60)}分钟${parseInt(time % 60)}秒`
        } else if (time >= 3600 && time < 3600 * 24) {
          time = `${parseInt(time / 3600)}小时${parseInt((time%3600)/60)}分钟${parseInt(time % 60)}秒`
        } else if (time >= 3600 * 24) {
          time = `${parseInt(time / 3600*24)}天${parseInt( (time%3600*24)/3600 )}小时${ parseInt((time%3600)/60) }分${parseInt(time%60)}秒`
        } else {
          if (parseInt(time) <= 0) {
              time = "0秒";
              //自动交卷
              submitType.value = true
              endType.value = true
              clearInterval(timeInter.value)
              for(let x in questionList.value){
                  saverecord(questionList.value[x])
              }
          } else {
            time = parseInt(time) + "秒";
          }
        }
      }
      return time;
    })
	const jump = (number)=>{
		const dom = document.getElementById(`question${number}`)
        if (dom) {
            const targetTop = window.scrollY + dom.getBoundingClientRect().top - 120;
            window.scrollTo({ top: targetTop, behavior: 'smooth' });
		}
	}
	//交卷状态
	const submitType = ref(false)
	const endType = ref(false)
	//试题
	const questionList = ref([])
    const ismark = ref(1)
	const getQuestionList = () => {
		context?.$http({
			url: 'examquestion/page',
			method: 'get',
			params: {
				page: 1,
				limit: 1000,
				sort: 'sequence',
				paperid: id.value
			}
		}).then(res => {
          res.data.data.list.forEach(item=>{
              if (item.options) {
                item.optionList = item.options?JSON.parse(item.options):[]
              } else {
                item.optionList = []
              }
              if(item.type==4){
                ismark.value = 0
              }
          })
			questionList.value = res.data.data.list
		})
	}
	//获取选项
	const codeChange = (type) => {
		let arr = ['A', 'B', 'C', 'D']
		return arr[type]
	}
	//多选题
	const type1Change = (e) => {
		questionList.value[currentIndex.value].myanswers = questionList.value[currentIndex.value].myanswers.sort()
		questionList.value[currentIndex.value].myanswer = e.sort().join(',')
	}

	//退出考试
	const leaveExam = () => {
		ElMessageBox.confirm(`是否退出考试？`, '提示', {
			confirmButtonText: '是',
			cancelButtonText: '否',
			type: 'warning',
		}).then(() => {
			history.back()
		}).catch(_ => {})
	}
	//结束考试
	const endExam = () => {
		history.back()
	}
	//分数统计
	const scoreChange = () => {
		let score = 0
		for (let x in questionList.value) {
			if (questionList.value[x].myanswer == questionList.value[x].answer) {
				questionList.value[x].myscore = questionList.value[x].score
			} else {
				questionList.value[x].myscore = 0
			}
			score += questionList.value[x].myscore
		}
		return score
	}
	//提交考试记录
	const saverecord = (row) => {
		let arr = {
			userid: user.value.id,
			username: user.value.yonghuxingming,
			paperid: examDetail.value.id,
			papername: examDetail.value.name,
			questionid: parseInt(row.id),
			questionname: row.questionname,
			options: row.options ? row.options : '[]',
			score: row.score,
			answer: row.answer,
			analysis: row.analysis,
			myanswer: row.myanswer,
			myscore: row.myanswer == row.answer ? row.score : 0,
            type:row.type,
            ismark:ismark.value,
		}
		context?.$http({
			url: 'examrecord/save',
			method: 'POST',
			data: arr
		}).then(res => {})
	}
	const currentIndex = ref(0)
	//提交
	const saveClick = () => {
		if (!questionList.value[currentIndex.value].myanswer) {
			context?.$toolUtil.message('请输入答案', 'error')
			return false
		}
		saverecord(questionList.value[currentIndex.value])
		submitType.value = true
	}
	const nextClick = () => {
		if (currentIndex.value == questionList.value.length - 1) {
			clearInterval(timeInter.value)
			endType.value = true
		} else {
			submitType.value = false
			currentIndex.value++
		}
	}
	init()
</script>
<style lang="scss">
.exam_view {
      padding:30px 0;
}
/* 头部 总盒子*/
.exam_view .exam_top{
    width: 100%;
    height: 80px;
    padding: 0px 7%;
    display: flex;
    background: var(--theme);
    box-sizing: border-box;
    align-items: center;
    justify-content: space-between;
    position: fixed;
    top: 0px;
    left: 0px;
    color: #fff;
    z-index: 1000;
}
/* 试卷 名称 */
.exam_view .exam_top .examTopLeft{
    width: calc(100% / 3);
    text-align: left;
    font-size: 16px;
}
/* 时间 */
.exam_view .exam_top .examTopCenter{
    width: calc(100% / 3);
    text-align: center;
    font-size: 16px;
}
/* 按钮 盒子 */
.exam_view .exam_top .examTopRight{
    width: calc(100% / 3);
    text-align: right;
}
/* 按钮 */
.exam_view .exam_top .examTopRight .endBtn{
    margin: 0px 10px 0px 0px;
    padding: 0px 10px;
    width: auto;
    height: 32px;
    font-size: 14px;
    color: rgb(51, 51, 51);
    border-radius: 4px;
    border: 1px solid rgb(221, 221, 221);
    background: rgb(255, 255, 255);
    cursor: pointer;
}
/* 悬浮 */
.exam_view .exam_top .examTopRight .endBtn:hover{
}

/* 试卷内容 盒子 */
.exam_view .examContent{
    width: 86%;
    margin: 80px auto 0px;
    text-align: left;
    border: 0px solid rgb(238, 238, 238);
    box-shadow: none;
    border-radius: 6px;
    background: none !important;
    padding: 0!important;
}

/* 题目 盒子 */
.exam_view .question_list .question{
    width: 100%;
    background: rgb(255, 255, 255);
    padding: 20px;
    margin: 0px 0px 20px;
    border-radius: 0px;
    border-width: 1px;
    border-style: solid;
    border-color: rgb(221, 221, 221);
}
/* 标题 */
.exam_view .question_list .question .questionTitle{
    width: 100%;
}
/* 题目类型 单选题 */
.exam_view .question_list .question .questionTitle .el-tag--light{
    background-color: rgb(240, 249, 235);
    border-color: rgb(225, 243, 216);
    color: rgb(103, 194, 58);
}
/* 选项 盒子 */
.exam_view .question_list .question .optionList{
    padding: 10px 0px;
    text-indent: 2rem;
}
/* 选项 */
.exam_view .question_list .question .optionList .option{
    padding: 0px 0px 10px;
}
/* 答案 盒子 */
.exam_view .question_list .question .answer{
    padding: 10px 0px;
}
.exam_view .question_list .question .answer input{
    height: 36px;
    line-height: 36px;
    border: 0px solid rgb(238, 238, 238);
    padding: 0px 10px;
    width: calc(100% - 120px);
    box-sizing: border-box;
    border-radius: 0px;
    background: rgb(255, 255, 255);
}
.exam_view .question_list .question .answer .el-select{
    line-height: 36px;
    border: 1px solid rgb(238, 238, 238);
    box-sizing: border-box;
    width: calc(100% - 120px);
    padding: 0px 10px;
    border-radius: 0px;
    background: rgb(255, 255, 255);
}
.exam_view .question_list .question .answer .el-select .el-select__wrapper{
    box-shadow:none;
    padding: 0;
}
/* 正确答案 */
.exam_view .question_list .question .answer .el-tag--success{
    background-color: rgb(240, 249, 235);
    border-color: rgb(225, 243, 216);
    color: rgb(103, 194, 58);
}
/* 答案错误 */
.exam_view .question_list .question .answer .el-tag--danger{
    background-color: rgb(254, 240, 240);
    border-color: rgb(253, 226, 226);
    color: rgb(245, 108, 108);
}
/* 解析 盒子 */
.exam_view .question_list .question .analysis_view{
    border: 1px solid rgb(238, 238, 238);
    border-radius: 0px;
    background: rgb(252, 252, 252);
    height: auto;
}
/* 标题 */
.exam_view .question_list .question .analysis_view .el-collapse-item__header{
    padding: 0px 10px;
    background: none;
    border: 0px;
    height: 40px;
}
/* 图标 */
.exam_view .question_list .question .analysis_view .el-collapse-item__header .el-collapse-item__arrow{
    color: rgb(153, 153, 153);
}
/* item */
.exam_view .question_list .question .analysis_view .el-collapse-item__content{
    background: rgb(255, 255, 255);
    padding: 0px 0px 10px;
    border-width: 0px 0px 1px;
    border-style: solid;
    border-color: rgb(238, 238, 238);
}
/* 正确答案 */
.exam_view .question_list .question .analysis_view .el-collapse-item__content .right_view{
    text-indent: 2rem;
    color: rgb(0, 0, 0);
    font-size: 14px;
}
/* 解析 */
.exam_view .question_list .question .analysis_view .el-collapse-item__content .analysis{
    text-indent: 2rem;
    color: rgb(0, 0, 0);
    font-size: 14px;
}
/*分割线 */
.exam_view .question_list .question .el-divider--horizontal{
    display: block;
    height: 0px;
    width: 100%;
    margin: 24px 0px;
}

/*按钮盒子 */
.exam_view .btn_view{
    width: 100%;
    text-align: center;
}
/*查看解析 */
.exam_view .btn_view .analysis{
    margin: 0px 10px 0px 0px;
    padding: 0px 24px;
    width: auto;
    height: 40px;
    font-size: 14px;
    color: rgb(255, 255, 255);
    border-radius: 4px;
    border: 0px;
    background: rgb(59, 182, 43);
    cursor: pointer;
}
/* 下一题 */
.exam_view .btn_view .next{
    margin: 0px 10px 0px 0px;
    padding: 0px 24px;
    width: auto;
    height: 40px;
    font-size: 14px;
    color: rgb(255, 255, 255);
    border-radius: 4px;
    border: 0px;
    background: rgb(168, 182, 43);
    cursor: pointer;
}
/* 提交 */
.exam_view .btn_view .submit{
    margin: 0px 10px 0px 0px;
    padding: 0px 24px;
    width: auto;
    height: 40px;
    font-size: 14px;
    color: #fff;
    border-radius: 4px;
    border: 0px;
    background: var(--theme);
    cursor: pointer;
    outline: none;
}
/* 结束考试 */
.exam_view .btn_view .end{
    margin: 0px 10px 0px 0px;
    padding: 0px 24px;
    width: auto;
    height: 40px;
    font-size: 14px;
    color: rgb(255, 255, 255);
    border-radius: 4px;
    border: 0px;
    background: rgb(217, 83, 79);
    cursor: pointer;
}

/* 成绩盒子 */
.exam_view .score_view{
    width: 86%;
    margin: 80px auto 0px;
    border: 1px solid rgb(221, 221, 221);
    box-shadow: none;
    border-radius: 8px;
    background: #fff;
    padding: 10px 0;
}
/* item */
.exam_view .score_view .score_item{
    padding: 0px 0px 10px;
    text-align: center;
    font-size: 30px;
    color: rgb(51, 51, 51);
}
/* 分数 */
.exam_view .score_view .score_num{
    font-size: 26px;
    color: rgb(255, 0, 0);
}


.exam_view .examContent {
    padding: 30px;
    background: var(--theme);
}
</style>