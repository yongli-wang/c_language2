"use strict";
(self["webpackChunkvue3_nb0"] = self["webpackChunkvue3_nb0"] || []).push([[285],{

/***/ 2854:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {


var $ = __webpack_require__(2446);
var aFunction = __webpack_require__(4098);
var toObject = __webpack_require__(5277);
var fails = __webpack_require__(6247);
var arrayMethodIsStrict = __webpack_require__(1854);

var test = [];
var nativeSort = test.sort;

// IE8-
var FAILS_ON_UNDEFINED = fails(function () {
  test.sort(undefined);
});
// V8 bug
var FAILS_ON_NULL = fails(function () {
  test.sort(null);
});
// Old WebKit
var STRICT_METHOD = arrayMethodIsStrict('sort');

var FORCED = FAILS_ON_UNDEFINED || !FAILS_ON_NULL || !STRICT_METHOD;

// `Array.prototype.sort` method
// https://tc39.es/ecma262/#sec-array.prototype.sort
$({ target: 'Array', proto: true, forced: FORCED }, {
  sort: function sort(comparefn) {
    return comparefn === undefined
      ? nativeSort.call(toObject(this))
      : nativeSort.call(toObject(this), aFunction(comparefn));
  }
});


/***/ }),

/***/ 3285:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ examination)
});

// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 3 modules
var toConsumableArray = __webpack_require__(8817);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.array.concat.js
var es_array_concat = __webpack_require__(6106);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.array.for-each.js
var es_array_for_each = __webpack_require__(5141);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.array.join.js
var es_array_join = __webpack_require__(4558);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.array.sort.js
var es_array_sort = __webpack_require__(2854);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.function.name.js
var es_function_name = __webpack_require__(5906);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.number.constructor.js
var es_number_constructor = __webpack_require__(4596);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.object.keys.js
var es_object_keys = __webpack_require__(688);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.object.to-string.js
var es_object_to_string = __webpack_require__(9915);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.parse-int.js
var es_parse_int = __webpack_require__(5380);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/esnext.iterator.constructor.js
var esnext_iterator_constructor = __webpack_require__(3384);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/esnext.iterator.for-each.js
var esnext_iterator_for_each = __webpack_require__(2261);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/web.dom-collections.for-each.js
var web_dom_collections_for_each = __webpack_require__(2932);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/web.timers.js
var web_timers = __webpack_require__(3639);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(5368);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(2512);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(9064);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/vue-router/dist/vue-router.esm-bundler.js
var vue_router_esm_bundler = __webpack_require__(9701);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/vuex/dist/vuex.esm-bundler.js + 5 modules
var vuex_esm_bundler = __webpack_require__(4007);
;// ../../../../../../../node_modules_admin/5/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_admin/5/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_admin/5/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/exam/exampaperlist/examination.vue?vue&type=script&setup=true&lang=js















var _hoisted_1 = {
  "class": "exam_view"
};
var _hoisted_2 = {
  "class": "exam_top"
};
var _hoisted_3 = {
  "class": "examTopLeft"
};
var _hoisted_4 = {
  "class": "examTopCenter"
};
var _hoisted_5 = {
  "class": "examTopRight"
};
var _hoisted_6 = {
  key: 0,
  "class": "score_view"
};
var _hoisted_7 = {
  key: 0,
  "class": "score_item"
};
var _hoisted_8 = {
  "class": "score_num"
};
var _hoisted_9 = {
  key: 1,
  "class": "score_item"
};
var _hoisted_10 = {
  "class": "btn_view"
};
var _hoisted_11 = {
  "class": "examContent"
};
var _hoisted_12 = {
  key: 0,
  "class": "question_list"
};
var _hoisted_13 = {
  "class": "question"
};
var _hoisted_14 = {
  "class": "questionTitle"
};
var _hoisted_15 = ["innerHTML"];
var _hoisted_16 = {
  key: 0,
  "class": "optionList"
};
var _hoisted_17 = {
  key: 1,
  "class": "answer"
};
var _hoisted_18 = {
  key: 2,
  "class": "answer"
};
var _hoisted_19 = {
  key: 0,
  "class": "right_view"
};
var _hoisted_20 = {
  "class": "analysis"
};
var _hoisted_21 = {
  key: 0,
  "class": "btn_view"
};



/* harmony default export */ const examinationvue_type_script_setup_true_lang_js = ({
  __name: 'examination',
  setup: function setup(__props) {
    var _getCurrentInstance;
    var moment = window.moment;
    var store = (0,vuex_esm_bundler/* useStore */.Pj)();
    var route = (0,vue_router_esm_bundler/* useRoute */.lq)();
    var context = (_getCurrentInstance = (0,runtime_core_esm_bundler/* getCurrentInstance */.nI)()) === null || _getCurrentInstance === void 0 ? void 0 : _getCurrentInstance.appContext.config.globalProperties;
    var projectName = context.$project.projectName;
    //初始化
    var id = (0,reactivity_esm_bundler/* ref */.KR)(0);
    var init = function init() {
      if (route.query.id) {
        id.value = route.query.id;
        getSession();
        getExamination();
        getQuestionList();
      }
    };
    //获取用户信息
    var user = (0,reactivity_esm_bundler/* ref */.KR)({});
    var getSession = function getSession() {
      context === null || context === void 0 || context.$http({
        url: "".concat(context === null || context === void 0 ? void 0 : context.$toolUtil.storageGet('sessionTable'), "/session"),
        method: 'get'
      }).then(function (res) {
        user.value = res.data.data;
      });
    };
    //获取试卷详情
    var examDetail = (0,reactivity_esm_bundler/* ref */.KR)({});
    var examTime = (0,reactivity_esm_bundler/* ref */.KR)(0);
    var timeInter = (0,reactivity_esm_bundler/* ref */.KR)(null);
    var getExamination = function getExamination() {
      context === null || context === void 0 || context.$http({
        url: "exampaper/info/".concat(id.value),
        method: 'get'
      }).then(function (res) {
        examDetail.value = res.data.data;
        examTime.value = Number(res.data.data.time * 60);
        timeInter.value = setInterval(function () {
          examTime.value--;
        }, 1000);
      });
    };
    var remainingTime = (0,runtime_core_esm_bundler/* computed */.EW)(function () {
      if (!examTime.value) return "0秒";
      var time = examTime.value;
      if (time) {
        if (time > 60 && time < 3600) {
          time = "".concat(parseInt(time / 60), "\u5206\u949F").concat(parseInt(time % 60), "\u79D2");
        } else if (time >= 3600 && time < 3600 * 24) {
          time = "".concat(parseInt(time / 3600), "\u5C0F\u65F6").concat(parseInt(time % 3600 / 60), "\u5206\u949F").concat(parseInt(time % 60), "\u79D2");
        } else if (time >= 3600 * 24) {
          time = "".concat(parseInt(time / 3600 * 24), "\u5929").concat(parseInt(time % 3600 * 24 / 3600), "\u5C0F\u65F6").concat(parseInt(time % 3600 / 60), "\u5206").concat(parseInt(time % 60), "\u79D2");
        } else {
          if (parseInt(time) <= 0) {
            time = "0秒";
            //自动交卷
            submitType.value = true;
            endType.value = true;
            clearInterval(timeInter.value);
            for (var x in questionList.value) {
              saverecord(questionList.value[x]);
            }
          } else {
            time = parseInt(time) + "秒";
          }
        }
      }
      return time;
    });
    var jump = function jump(number) {
      var dom = document.getElementById("question".concat(number));
      if (dom) {
        var targetTop = window.scrollY + dom.getBoundingClientRect().top - 120;
        window.scrollTo({
          top: targetTop,
          behavior: 'smooth'
        });
      }
    };
    //交卷状态
    var submitType = (0,reactivity_esm_bundler/* ref */.KR)(false);
    var endType = (0,reactivity_esm_bundler/* ref */.KR)(false);
    //试题
    var questionList = (0,reactivity_esm_bundler/* ref */.KR)([]);
    var ismark = (0,reactivity_esm_bundler/* ref */.KR)(1);
    var getQuestionList = function getQuestionList() {
      context === null || context === void 0 || context.$http({
        url: 'examquestion/page',
        method: 'get',
        params: {
          page: 1,
          limit: 1000,
          sort: 'sequence',
          paperid: id.value
        }
      }).then(function (res) {
        res.data.data.list.forEach(function (item) {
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
    var codeChange = function codeChange(type) {
      var arr = ['A', 'B', 'C', 'D'];
      return arr[type];
    };
    //多选题
    var type1Change = function type1Change(e) {
      questionList.value[currentIndex.value].myanswers = questionList.value[currentIndex.value].myanswers.sort();
      questionList.value[currentIndex.value].myanswer = e.sort().join(',');
    };

    //退出考试
    var leaveExam = function leaveExam() {
      ElMessageBox.confirm("\u662F\u5426\u9000\u51FA\u8003\u8BD5\uFF1F", '提示', {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning'
      }).then(function () {
        history.back();
      })["catch"](function (_) {});
    };
    //结束考试
    var endExam = function endExam() {
      history.back();
    };
    //分数统计
    var scoreChange = function scoreChange() {
      var score = 0;
      for (var x in questionList.value) {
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
    var saverecord = function saverecord(row) {
      var arr = {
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
      context === null || context === void 0 || context.$http({
        url: 'examrecord/save',
        method: 'POST',
        data: arr
      }).then(function (res) {});
    };
    var currentIndex = (0,reactivity_esm_bundler/* ref */.KR)(0);
    //提交
    var saveClick = function saveClick() {
      if (!questionList.value[currentIndex.value].myanswer) {
        context === null || context === void 0 || context.$toolUtil.message('请输入答案', 'error');
        return false;
      }
      saverecord(questionList.value[currentIndex.value]);
      submitType.value = true;
    };
    var nextClick = function nextClick() {
      if (currentIndex.value == questionList.value.length - 1) {
        clearInterval(timeInter.value);
        endType.value = true;
      } else {
        submitType.value = false;
        currentIndex.value++;
      }
    };
    init();
    return function (_ctx, _cache) {
      var _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-button");
      var _component_el_tag = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-tag");
      var _component_el_option = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-option");
      var _component_el_select = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-select");
      var _component_el_input = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-input");
      var _component_el_collapse_item = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-collapse-item");
      var _component_el_collapse = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-collapse");
      return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, (0,shared_esm_bundler/* toDisplayString */.v_)(examDetail.value.name) + "(共" + (0,shared_esm_bundler/* toDisplayString */.v_)(questionList.value.length) + "题)", 1), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, "剩余时间" + (0,shared_esm_bundler/* toDisplayString */.v_)(remainingTime.value), 1), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_button, {
        "class": "exit",
        onClick: leaveExam
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[5] || (_cache[5] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("退出考试", -1)]));
        }),
        _: 1
      })])]), endType.value ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_6, [ismark.value ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_7, [_cache[6] || (_cache[6] = (0,runtime_core_esm_bundler/* createTextVNode */.eW)(" 考试成绩：", -1)), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_8, (0,shared_esm_bundler/* toDisplayString */.v_)(scoreChange()), 1)])) : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_9, " 已完成，等待批阅 ")), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_10, [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_button, {
        "class": "end",
        type: "danger",
        onClick: endExam
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[7] || (_cache[7] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("结束考试", -1)]));
        }),
        _: 1
      })])])) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_11, [questionList.value.length && !endType.value ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_12, [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_13, [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_14, [(0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(currentIndex.value + 1) + "、", 1), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", {
        innerHTML: questionList.value[currentIndex.value].questionname
      }, null, 8, _hoisted_15), questionList.value[currentIndex.value].type == 0 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
        key: 0,
        type: "success"
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[8] || (_cache[8] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("单选题", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), questionList.value[currentIndex.value].type == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
        key: 1,
        type: "warning"
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[9] || (_cache[9] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("多选题", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), questionList.value[currentIndex.value].type == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
        key: 2,
        type: "danger"
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[10] || (_cache[10] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("判断题", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), questionList.value[currentIndex.value].type == 3 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
        key: 3,
        type: "info"
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[11] || (_cache[11] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("填空题", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), questionList.value[currentIndex.value].type == 4 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
        key: 4
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[12] || (_cache[12] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("主观题", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)]), questionList.value[currentIndex.value].type == 0 || questionList.value[currentIndex.value].type == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_16, [((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(questionList.value[currentIndex.value].optionList, function (items, indexs) {
        return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", {
          "class": "option",
          key: _ctx.index
        }, (0,shared_esm_bundler/* toDisplayString */.v_)(codeChange(indexs)) + "：" + (0,shared_esm_bundler/* toDisplayString */.v_)(items.text), 1);
      }), 128))])) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), !submitType.value ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_17, [questionList.value[currentIndex.value].type == 2 || questionList.value[currentIndex.value].type == 0 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_select, {
        key: 0,
        modelValue: questionList.value[currentIndex.value].myanswer,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
          return questionList.value[currentIndex.value].myanswer = $event;
        }),
        placeholder: "输入答案"
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return [questionList.value[currentIndex.value].type == 0 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
            key: 0
          }, (0,runtime_core_esm_bundler/* renderList */.pI)(questionList.value[currentIndex.value].optionList, function (items, indexs) {
            return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_option, {
              label: codeChange(indexs),
              value: codeChange(indexs)
            }, null, 8, ["label", "value"]);
          }), 256)) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), questionList.value[currentIndex.value].type == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
            key: 1
          }, [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_option, {
            label: "对",
            value: "A"
          }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_option, {
            label: "错",
            value: "B"
          })], 64)) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)];
        }),
        _: 1
      }, 8, ["modelValue"])) : questionList.value[currentIndex.value].type == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_select, {
        key: 1,
        modelValue: questionList.value[currentIndex.value].myanswers,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = function ($event) {
          return questionList.value[currentIndex.value].myanswers = $event;
        }),
        placeholder: "输入答案",
        multiple: "",
        onChange: _cache[2] || (_cache[2] = function (e) {
          return type1Change(e);
        })
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return [((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(questionList.value[currentIndex.value].optionList, function (items, indexs) {
            return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_option, {
              label: codeChange(indexs),
              value: codeChange(indexs)
            }, null, 8, ["label", "value"]);
          }), 256))];
        }),
        _: 1
      }, 8, ["modelValue"])) : questionList.value[currentIndex.value].type == 4 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_input, {
        key: 2,
        "class": "answer_textarea",
        type: "textarea",
        modelValue: questionList.value[currentIndex.value].myanswer,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = function ($event) {
          return questionList.value[currentIndex.value].myanswer = $event;
        }),
        placeholder: "请输入"
      }, null, 8, ["modelValue"])) : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_input, {
        key: 3,
        "class": "answer_inp",
        modelValue: questionList.value[currentIndex.value].myanswer,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = function ($event) {
          return questionList.value[currentIndex.value].myanswer = $event;
        }),
        placeholder: "输入答案"
      }, null, 8, ["modelValue"]))])) : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_18, [questionList.value[currentIndex.value].type != 4 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
        key: 0
      }, [questionList.value[currentIndex.value].answer == questionList.value[currentIndex.value].myanswer ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
        key: 0,
        type: "success",
        size: "large"
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[13] || (_cache[13] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("答案正确", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), questionList.value[currentIndex.value].answer != questionList.value[currentIndex.value].myanswer ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
        key: 1,
        type: "danger",
        size: "large"
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[14] || (_cache[14] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("答案错误", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)], 64)) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), (0,runtime_core_esm_bundler/* createTextVNode */.eW)(" 我的答案：" + (0,shared_esm_bundler/* toDisplayString */.v_)(questionList.value[currentIndex.value].type != 2 ? questionList.value[currentIndex.value].myanswer : {
        'A': '对',
        'B': '错'
      }[questionList.value[currentIndex.value].myanswer]), 1)])), submitType.value ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_collapse, {
        key: 3,
        "model-value": "1",
        "class": "analysis_view"
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_collapse_item, {
            title: "查看解析",
            name: "1"
          }, {
            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
              return [questionList.value[currentIndex.value].type != 4 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_19, " 正确答案：" + (0,shared_esm_bundler/* toDisplayString */.v_)(questionList.value[currentIndex.value].type != 2 ? questionList.value[currentIndex.value].answer : {
                'A': '对',
                'B': '错'
              }[questionList.value[currentIndex.value].answer]), 1)) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_20, "解析：" + (0,shared_esm_bundler/* toDisplayString */.v_)(questionList.value[currentIndex.value].analysis), 1)];
            }),
            _: 1
          })];
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)])])) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", null, [questionList.value.length && !endType.value ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_21, [!submitType.value ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_button, {
        key: 0,
        "class": "submit",
        type: "success",
        onClick: saveClick
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[15] || (_cache[15] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("提交", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), submitType.value ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_button, {
        key: 1,
        "class": "next",
        type: "warning",
        onClick: nextClick
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[16] || (_cache[16] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("下一题", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)])) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)])])]);
    };
  }
});
;// ./src/views/exam/exampaperlist/examination.vue?vue&type=script&setup=true&lang=js
 
;// ../../../../../../../node_modules_admin/5/node_modules/mini-css-extract-plugin/dist/loader.js??clonedRuleSet-22.use[0]!../../../../../../../node_modules_admin/5/node_modules/css-loader/dist/cjs.js??clonedRuleSet-22.use[1]!../../../../../../../node_modules_admin/5/node_modules/vue-loader/dist/stylePostLoader.js!../../../../../../../node_modules_admin/5/node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-22.use[2]!../../../../../../../node_modules_admin/5/node_modules/sass-loader/dist/cjs.js??clonedRuleSet-22.use[3]!../../../../../../../node_modules_admin/5/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/exam/exampaperlist/examination.vue?vue&type=style&index=0&id=a927a20a&lang=scss
// extracted by mini-css-extract-plugin

;// ./src/views/exam/exampaperlist/examination.vue?vue&type=style&index=0&id=a927a20a&lang=scss

;// ./src/views/exam/exampaperlist/examination.vue



;

const __exports__ = examinationvue_type_script_setup_true_lang_js;

/* harmony default export */ const examination = (__exports__);

/***/ })

}]);
//# sourceMappingURL=285.5c8b0a42.js.map