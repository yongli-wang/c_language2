"use strict";
(self["webpackChunkvue3_nf0"] = self["webpackChunkvue3_nf0"] || []).push([[452],{

/***/ 7452:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ examination; }
});

// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(67);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(8506);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(8465);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/vue-router/dist/vue-router.esm-bundler.js
var vue_router_esm_bundler = __webpack_require__(4904);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/vuex/dist/vuex.esm-bundler.js + 5 modules
var vuex_esm_bundler = __webpack_require__(247);
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/5/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_front/5/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/exam/examination.vue?vue&type=script&setup=true&lang=js

const _hoisted_1 = {
  class: "exam_view"
};
const _hoisted_2 = {
  class: "exam_top"
};
const _hoisted_3 = {
  class: "examTopLeft"
};
const _hoisted_4 = {
  class: "examTopCenter"
};
const _hoisted_5 = {
  class: "examTopRight"
};
const _hoisted_6 = {
  key: 0,
  class: "score_view"
};
const _hoisted_7 = {
  key: 0,
  class: "score_item"
};
const _hoisted_8 = {
  class: "score_num"
};
const _hoisted_9 = {
  key: 1,
  class: "score_item"
};
const _hoisted_10 = {
  class: "btn_view"
};
const _hoisted_11 = {
  class: "examContent"
};
const _hoisted_12 = {
  key: 0,
  class: "question_list"
};
const _hoisted_13 = {
  class: "question"
};
const _hoisted_14 = {
  class: "questionTitle"
};
const _hoisted_15 = ["innerHTML"];
const _hoisted_16 = {
  key: 0,
  class: "optionList"
};
const _hoisted_17 = {
  key: 1,
  class: "answer"
};
const _hoisted_18 = {
  key: 2,
  class: "answer"
};
const _hoisted_19 = {
  key: 0,
  class: "right_view"
};
const _hoisted_20 = {
  class: "analysis"
};
const _hoisted_21 = {
  key: 0,
  class: "btn_view"
};



/* harmony default export */ var examinationvue_type_script_setup_true_lang_js = ({
  __name: 'examination',
  setup(__props) {
    const moment = window.moment;
    const store = (0,vuex_esm_bundler/* useStore */.oR)();
    const route = (0,vue_router_esm_bundler/* useRoute */.yj)();
    const context = (0,runtime_core_esm_bundler/* getCurrentInstance */.FN)()?.appContext.config.globalProperties;
    const projectName = context.$project.projectName;
    //初始化
    const id = (0,reactivity_esm_bundler/* ref */.iH)(0);
    const init = () => {
      if (route.query.id) {
        id.value = route.query.id;
        getSession();
        getExamination();
        getQuestionList();
      }
    };
    //获取用户信息
    const user = (0,reactivity_esm_bundler/* ref */.iH)({});
    const getSession = () => {
      context?.$http({
        url: `${context?.$toolUtil.storageGet('frontSessionTable')}/session`,
        method: 'get'
      }).then(res => {
        user.value = res.data.data;
      });
    };
    //获取试卷详情
    const examDetail = (0,reactivity_esm_bundler/* ref */.iH)({});
    const examTime = (0,reactivity_esm_bundler/* ref */.iH)(0);
    const timeInter = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const getExamination = () => {
      context?.$http({
        url: `exampaper/info/${id.value}`,
        method: 'get'
      }).then(res => {
        examDetail.value = res.data.data;
        examTime.value = Number(res.data.data.time * 60);
        timeInter.value = setInterval(() => {
          examTime.value--;
        }, 1000);
      });
    };
    const remainingTime = (0,runtime_core_esm_bundler/* computed */.Fl)(() => {
      if (!examTime.value) return "0秒";
      let time = examTime.value;
      if (time) {
        if (time > 60 && time < 3600) {
          time = `${parseInt(time / 60)}分钟${parseInt(time % 60)}秒`;
        } else if (time >= 3600 && time < 3600 * 24) {
          time = `${parseInt(time / 3600)}小时${parseInt(time % 3600 / 60)}分钟${parseInt(time % 60)}秒`;
        } else if (time >= 3600 * 24) {
          time = `${parseInt(time / 3600 * 24)}天${parseInt(time % 3600 * 24 / 3600)}小时${parseInt(time % 3600 / 60)}分${parseInt(time % 60)}秒`;
        } else {
          if (parseInt(time) <= 0) {
            time = "0秒";
            //自动交卷
            submitType.value = true;
            endType.value = true;
            clearInterval(timeInter.value);
            for (let x in questionList.value) {
              saverecord(questionList.value[x]);
            }
          } else {
            time = parseInt(time) + "秒";
          }
        }
      }
      return time;
    });
    const jump = number => {
      const dom = document.getElementById(`question${number}`);
      if (dom) {
        const targetTop = window.scrollY + dom.getBoundingClientRect().top - 120;
        window.scrollTo({
          top: targetTop,
          behavior: 'smooth'
        });
      }
    };
    //交卷状态
    const submitType = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const endType = (0,reactivity_esm_bundler/* ref */.iH)(false);
    //试题
    const questionList = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const ismark = (0,reactivity_esm_bundler/* ref */.iH)(1);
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
        res.data.data.list.forEach(item => {
          if (item.options) {
            item.optionList = item.options ? JSON.parse(item.options) : [];
          } else {
            item.optionList = [];
          }
          if (item.type == 4) {
            ismark.value = 0;
          }
        });
        questionList.value = res.data.data.list;
      });
    };
    //获取选项
    const codeChange = type => {
      let arr = ['A', 'B', 'C', 'D'];
      return arr[type];
    };
    //多选题
    const type1Change = e => {
      questionList.value[currentIndex.value].myanswers = questionList.value[currentIndex.value].myanswers.sort();
      questionList.value[currentIndex.value].myanswer = e.sort().join(',');
    };

    //退出考试
    const leaveExam = () => {
      ElMessageBox.confirm(`是否退出考试？`, '提示', {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning'
      }).then(() => {
        history.back();
      }).catch(_ => {});
    };
    //结束考试
    const endExam = () => {
      history.back();
    };
    //分数统计
    const scoreChange = () => {
      let score = 0;
      for (let x in questionList.value) {
        if (questionList.value[x].myanswer == questionList.value[x].answer) {
          questionList.value[x].myscore = questionList.value[x].score;
        } else {
          questionList.value[x].myscore = 0;
        }
        score += questionList.value[x].myscore;
      }
      return score;
    };
    //提交考试记录
    const saverecord = row => {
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
        type: row.type,
        ismark: ismark.value
      };
      context?.$http({
        url: 'examrecord/save',
        method: 'POST',
        data: arr
      }).then(res => {});
    };
    const currentIndex = (0,reactivity_esm_bundler/* ref */.iH)(0);
    //提交
    const saveClick = () => {
      if (!questionList.value[currentIndex.value].myanswer) {
        context?.$toolUtil.message('请输入答案', 'error');
        return false;
      }
      saverecord(questionList.value[currentIndex.value]);
      submitType.value = true;
    };
    const nextClick = () => {
      if (currentIndex.value == questionList.value.length - 1) {
        clearInterval(timeInter.value);
        endType.value = true;
      } else {
        submitType.value = false;
        currentIndex.value++;
      }
    };
    init();
    return (_ctx, _cache) => {
      const _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-button");
      const _component_el_tag = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-tag");
      const _component_el_option = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-option");
      const _component_el_select = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-select");
      const _component_el_input = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-input");
      const _component_el_collapse_item = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-collapse-item");
      const _component_el_collapse = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-collapse");
      return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_1, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_2, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_3, (0,shared_esm_bundler/* toDisplayString */.zw)(examDetail.value.name) + "(共" + (0,shared_esm_bundler/* toDisplayString */.zw)(questionList.value.length) + "题)", 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_4, "剩余时间" + (0,shared_esm_bundler/* toDisplayString */.zw)(remainingTime.value), 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_5, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        class: "exit",
        onClick: leaveExam
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[5] || (_cache[5] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("退出考试", -1)])),
        _: 1,
        __: [5]
      })])]), endType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_6, [ismark.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_7, [_cache[6] || (_cache[6] = (0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" 考试成绩：", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_8, (0,shared_esm_bundler/* toDisplayString */.zw)(scoreChange()), 1)])) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_9, " 已完成，等待批阅 ")), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_10, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        class: "end",
        type: "danger",
        onClick: endExam
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[7] || (_cache[7] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("结束考试", -1)])),
        _: 1,
        __: [7]
      })])])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_11, [questionList.value.length && !endType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_12, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_13, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_14, [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(currentIndex.value + 1) + "、", 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
        innerHTML: questionList.value[currentIndex.value].questionname
      }, null, 8, _hoisted_15), questionList.value[currentIndex.value].type == 0 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_tag, {
        key: 0,
        type: "success"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[8] || (_cache[8] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("单选题", -1)])),
        _: 1,
        __: [8]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), questionList.value[currentIndex.value].type == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_tag, {
        key: 1,
        type: "warning"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[9] || (_cache[9] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("多选题", -1)])),
        _: 1,
        __: [9]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), questionList.value[currentIndex.value].type == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_tag, {
        key: 2,
        type: "danger"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[10] || (_cache[10] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("判断题", -1)])),
        _: 1,
        __: [10]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), questionList.value[currentIndex.value].type == 3 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_tag, {
        key: 3,
        type: "info"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[11] || (_cache[11] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("填空题", -1)])),
        _: 1,
        __: [11]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), questionList.value[currentIndex.value].type == 4 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_tag, {
        key: 4
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[12] || (_cache[12] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("主观题", -1)])),
        _: 1,
        __: [12]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]), questionList.value[currentIndex.value].type == 0 || questionList.value[currentIndex.value].type == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_16, [((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, (0,runtime_core_esm_bundler/* renderList */.Ko)(questionList.value[currentIndex.value].optionList, (items, indexs) => {
        return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
          class: "option",
          key: _ctx.index
        }, (0,shared_esm_bundler/* toDisplayString */.zw)(codeChange(indexs)) + "：" + (0,shared_esm_bundler/* toDisplayString */.zw)(items.text), 1);
      }), 128))])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), !submitType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_17, [questionList.value[currentIndex.value].type == 2 || questionList.value[currentIndex.value].type == 0 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_select, {
        key: 0,
        modelValue: questionList.value[currentIndex.value].myanswer,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => questionList.value[currentIndex.value].myanswer = $event),
        placeholder: "输入答案"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [questionList.value[currentIndex.value].type == 0 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, {
          key: 0
        }, (0,runtime_core_esm_bundler/* renderList */.Ko)(questionList.value[currentIndex.value].optionList, (items, indexs) => {
          return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_option, {
            label: codeChange(indexs),
            value: codeChange(indexs)
          }, null, 8, ["label", "value"]);
        }), 256)) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), questionList.value[currentIndex.value].type == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, {
          key: 1
        }, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_option, {
          label: "对",
          value: "A"
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_option, {
          label: "错",
          value: "B"
        })], 64)) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]),
        _: 1
      }, 8, ["modelValue"])) : questionList.value[currentIndex.value].type == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_select, {
        key: 1,
        modelValue: questionList.value[currentIndex.value].myanswers,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => questionList.value[currentIndex.value].myanswers = $event),
        placeholder: "输入答案",
        multiple: "",
        onChange: _cache[2] || (_cache[2] = e => type1Change(e))
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, (0,runtime_core_esm_bundler/* renderList */.Ko)(questionList.value[currentIndex.value].optionList, (items, indexs) => {
          return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_option, {
            label: codeChange(indexs),
            value: codeChange(indexs)
          }, null, 8, ["label", "value"]);
        }), 256))]),
        _: 1
      }, 8, ["modelValue"])) : questionList.value[currentIndex.value].type == 4 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_input, {
        key: 2,
        class: "answer_textarea",
        type: "textarea",
        modelValue: questionList.value[currentIndex.value].myanswer,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => questionList.value[currentIndex.value].myanswer = $event),
        placeholder: "请输入"
      }, null, 8, ["modelValue"])) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_input, {
        key: 3,
        class: "answer_inp",
        modelValue: questionList.value[currentIndex.value].myanswer,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => questionList.value[currentIndex.value].myanswer = $event),
        placeholder: "输入答案"
      }, null, 8, ["modelValue"]))])) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_18, [questionList.value[currentIndex.value].type != 4 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, {
        key: 0
      }, [questionList.value[currentIndex.value].answer == questionList.value[currentIndex.value].myanswer ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_tag, {
        key: 0,
        type: "success",
        size: "large"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[13] || (_cache[13] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("答案正确", -1)])),
        _: 1,
        __: [13]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), questionList.value[currentIndex.value].answer != questionList.value[currentIndex.value].myanswer ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_tag, {
        key: 1,
        type: "danger",
        size: "large"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[14] || (_cache[14] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("答案错误", -1)])),
        _: 1,
        __: [14]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)], 64)) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" 我的答案：" + (0,shared_esm_bundler/* toDisplayString */.zw)(questionList.value[currentIndex.value].type != 2 ? questionList.value[currentIndex.value].myanswer : {
        'A': '对',
        'B': '错'
      }[questionList.value[currentIndex.value].myanswer]), 1)])), submitType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_collapse, {
        key: 3,
        "model-value": "1",
        class: "analysis_view"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_collapse_item, {
          title: "查看解析",
          name: "1"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [questionList.value[currentIndex.value].type != 4 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_19, " 正确答案：" + (0,shared_esm_bundler/* toDisplayString */.zw)(questionList.value[currentIndex.value].type != 2 ? questionList.value[currentIndex.value].answer : {
            'A': '对',
            'B': '错'
          }[questionList.value[currentIndex.value].answer]), 1)) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_20, "解析：" + (0,shared_esm_bundler/* toDisplayString */.zw)(questionList.value[currentIndex.value].analysis), 1)]),
          _: 1
        })]),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)])])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", null, [questionList.value.length && !endType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_21, [!submitType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 0,
        class: "submit",
        type: "success",
        onClick: saveClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[15] || (_cache[15] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("提交", -1)])),
        _: 1,
        __: [15]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), submitType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 1,
        class: "next",
        type: "warning",
        onClick: nextClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[16] || (_cache[16] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("下一题", -1)])),
        _: 1,
        __: [16]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)])])]);
    };
  }
});
;// CONCATENATED MODULE: ./src/views/pages/exam/examination.vue?vue&type=script&setup=true&lang=js
 
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/5/node_modules/mini-css-extract-plugin/dist/loader.js??clonedRuleSet-22.use[0]!../../../../../../../node_modules_front/5/node_modules/css-loader/dist/cjs.js??clonedRuleSet-22.use[1]!../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/stylePostLoader.js!../../../../../../../node_modules_front/5/node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-22.use[2]!../../../../../../../node_modules_front/5/node_modules/sass-loader/dist/cjs.js??clonedRuleSet-22.use[3]!../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/exam/examination.vue?vue&type=style&index=0&id=0e1c7d1a&lang=scss
// extracted by mini-css-extract-plugin

;// CONCATENATED MODULE: ./src/views/pages/exam/examination.vue?vue&type=style&index=0&id=0e1c7d1a&lang=scss

;// CONCATENATED MODULE: ./src/views/pages/exam/examination.vue



;

const __exports__ = examinationvue_type_script_setup_true_lang_js;

/* harmony default export */ var examination = (__exports__);

/***/ })

}]);
//# sourceMappingURL=452.ec4ef667.js.map