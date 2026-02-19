"use strict";
(self["webpackChunkvue3_nb0"] = self["webpackChunkvue3_nb0"] || []).push([[335],{

/***/ 9716:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ list)
});

// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 3 modules
var toConsumableArray = __webpack_require__(8817);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.array.for-each.js
var es_array_for_each = __webpack_require__(5141);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.array.join.js
var es_array_join = __webpack_require__(4558);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.date.to-json.js
var es_date_to_json = __webpack_require__(2811);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.json.stringify.js
var es_json_stringify = __webpack_require__(3246);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.number.constructor.js
var es_number_constructor = __webpack_require__(4596);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.object.keys.js
var es_object_keys = __webpack_require__(688);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.object.to-string.js
var es_object_to_string = __webpack_require__(9915);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.regexp.exec.js
var es_regexp_exec = __webpack_require__(7103);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.string.iterator.js
var es_string_iterator = __webpack_require__(5612);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.string.replace.js
var es_string_replace = __webpack_require__(6376);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/esnext.iterator.constructor.js
var esnext_iterator_constructor = __webpack_require__(3384);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/esnext.iterator.for-each.js
var esnext_iterator_for_each = __webpack_require__(2261);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/web.dom-collections.for-each.js
var web_dom_collections_for_each = __webpack_require__(2932);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/web.dom-collections.iterator.js
var web_dom_collections_iterator = __webpack_require__(3585);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(5368);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(2512);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(9064);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.array.splice.js
var es_array_splice = __webpack_require__(2050);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.date.to-string.js
var es_date_to_string = __webpack_require__(3808);
// EXTERNAL MODULE: ../../../../../../../node_modules_admin/5/node_modules/core-js/modules/es.function.name.js
var es_function_name = __webpack_require__(5906);
;// ../../../../../../../node_modules_admin/5/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_admin/5/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_admin/5/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/exam/examquestionbank/formModel.vue?vue&type=script&setup=true&lang=js









var _hoisted_1 = {
  key: 0,
  style: {
    "width": "100%",
    "text-align": "center",
    "padding-top": "10px"
  }
};
var _hoisted_2 = {
  key: 0,
  style: {
    "width": "100%",
    "text-align": "center",
    "padding-top": "10px"
  }
};
var _hoisted_3 = {
  "class": "formModel_btn_box"
};


var tableName = 'examquestionbank';
var formName = '题目';
//基础信息
//form表单

/* harmony default export */ const formModelvue_type_script_setup_true_lang_js = ({
  __name: 'formModel',
  emits: ['formModelChange'],
  setup: function setup(__props, _ref) {
    var _getCurrentInstance;
    var __expose = _ref.expose,
      __emit = _ref.emit;
    var user = (0,runtime_core_esm_bundler/* computed */.EW)(function () {
      return store.getters['user/session'];
    });
    var context = (_getCurrentInstance = (0,runtime_core_esm_bundler/* getCurrentInstance */.nI)()) === null || _getCurrentInstance === void 0 ? void 0 : _getCurrentInstance.appContext.config.globalProperties;
    var emit = __emit;
    //基础信息
    var form = (0,reactivity_esm_bundler/* ref */.KR)({
      papername: '',
      paperid: '',
      questionname: '',
      answer: '',
      analysis: '',
      score: '',
      sequence: '',
      type: '',
      optionList: [{
        text: ''
      }, {
        text: ''
      }]
    });
    var disabledForm = (0,reactivity_esm_bundler/* ref */.KR)({
      name: false,
      time: false,
      status: false
    });
    var formVisible = (0,reactivity_esm_bundler/* ref */.KR)(false);
    var formTitle = (0,reactivity_esm_bundler/* ref */.KR)('');
    //表单验证
    //匹配数字
    var validateNumber = function validateNumber(rule, value, callback) {
      if (!value) {
        callback();
      } else if (!(context !== null && context !== void 0 && context.$toolUtil.isNumber(value))) {
        callback(new Error("请输入数字"));
      } else {
        callback();
      }
    };
    var rules = (0,reactivity_esm_bundler/* ref */.KR)({
      type: [{
        required: true,
        message: '请选择题目类型',
        trigger: 'blur'
      }],
      score: [{
        required: true,
        message: '请输入分值',
        trigger: 'blur'
      }],
      questionname: [{
        required: true,
        message: '请输入题目',
        trigger: 'blur'
      }],
      analysis: [{
        required: true,
        message: '请输入解析',
        trigger: 'blur'
      }],
      sequence: [{
        required: true,
        message: '请输入排序',
        trigger: 'blur'
      }]
    });
    //表单验证
    var formRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
    var id = (0,reactivity_esm_bundler/* ref */.KR)(0);
    //获取唯一标识
    var getUUID = function getUUID() {
      return new Date().getTime();
    };
    //重置
    var resetForm = function resetForm() {
      form.value = {
        papername: '',
        paperid: '',
        questionname: '',
        answer: '',
        analysis: '',
        score: '',
        sequence: '',
        type: '',
        optionList: [{
          text: ''
        }, {
          text: ''
        }]
      };
    };
    //获取info
    var getInfo = function getInfo() {
      context === null || context === void 0 || context.$http({
        url: "examquestionbank/info/".concat(id.value),
        method: 'get'
      }).then(function (res) {
        if (res.data.data.options) {
          res.data.data.optionList = JSON.parse(res.data.data.options);
        } else {
          res.data.data.optionList = [];
        }
        if (res.data.data.type == 1) {
          res.data.data.answers = res.data.data.answer.split(',');
        }
        form.value = res.data.data;
        formVisible.value = true;
      });
    };
    var isAdd = (0,reactivity_esm_bundler/* ref */.KR)(false);
    //初始化
    var init = function init() {
      var refid = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
      if (!refid) {
        formTitle.value = '添加';
        isAdd.value = true;
      } else if (type == 'edit') {
        formTitle.value = '编辑';
        isAdd.value = true;
      } else {
        formTitle.value = '查看';
        isAdd.value = false;
      }
      resetForm();
      if (refid) {
        id.value = refid;
        getInfo();
      }
      formVisible.value = true;
    };
    //初始化
    //题目类型
    var typeChange = function typeChange(e) {
      if (e == 3) {
        form.value.optionList = [];
      } else if (e == 2) {
        form.value.optionList = [{
          text: '对'
        }, {
          text: '错'
        }];
      } else {
        form.value.optionList = [{
          text: ''
        }, {
          text: ''
        }];
      }
      (0,runtime_core_esm_bundler/* nextTick */.dY)(function () {
        form.value.answer = '';
        form.value.answers = [];
      });
    };
    //多选答案处理
    var answerChange = function answerChange() {
      form.value.answer = form.value.answers.join(',');
    };
    var codeChange = function codeChange(type) {
      var arr = ['A', 'B', 'C', 'D'];
      return arr[type];
    };
    //删除选项
    var delOption = function delOption(index) {
      form.value.optionList.splice(index, 1);
    };
    //新增选项
    var addOption = function addOption() {
      form.value.optionList.push({
        text: ''
      });
    };
    //声明父级调用
    __expose({
      init: init
    });
    //关闭
    var closeClick = function closeClick() {
      formVisible.value = false;
    };
    //提交
    var save = function save() {
      formRef.value.validate(function (valid) {
        if (valid) {
          if (form.value.type == 0 || form.value.type == 1 || form.value.type == 2) {
            if (form.value.optionList.length > 1) {
              for (var x in form.value.optionList) {
                form.value.optionList[x].code = codeChange(x);
              }
              form.value.options = JSON.stringify(form.value.optionList);
            } else {
              context === null || context === void 0 || context.$toolUtil.message('至少输入一个选项', 'error');
              return false;
            }
          } else {
            form.value.options = '';
          }
          if (form.value.answer == '' && form.value.type != 4) {
            context === null || context === void 0 || context.$toolUtil.message('请输入答案', 'error');
            return false;
          }
          context === null || context === void 0 || context.$http({
            url: "examquestionbank/".concat(!form.value.id ? "save" : "update"),
            method: 'post',
            data: form.value
          }).then(function (res) {
            context.$message.success("\u64CD\u4F5C\u6210\u529F");
            formVisible.value = false;
            emit('formModelChange');
          });
        }
      });
    };
    return function (_ctx, _cache) {
      var _component_el_option = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-option");
      var _component_el_select = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-select");
      var _component_el_form_item = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-form-item");
      var _component_el_col = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-col");
      var _component_el_input = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-input");
      var _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-button");
      var _component_el_row = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-row");
      var _component_el_form = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-form");
      var _component_el_dialog = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-dialog");
      return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", null, [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_dialog, {
        "class": "edit_form",
        modelValue: formVisible.value,
        "onUpdate:modelValue": _cache[9] || (_cache[9] = function ($event) {
          return formVisible.value = $event;
        }),
        title: formTitle.value,
        width: "70%",
        "destroy-on-close": "",
        fullscreen: false
      }, (0,runtime_core_esm_bundler/* createSlots */.eX)({
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form, {
            "class": "formModel_form",
            ref_key: "formRef",
            ref: formRef,
            model: form.value,
            rules: rules.value
          }, {
            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
              return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_row, null, {
                "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_col, {
                    span: 12
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "题目类型",
                        prop: "type"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_select, {
                            "class": "list_sel",
                            disabled: !isAdd.value,
                            modelValue: form.value.type,
                            "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
                              return form.value.type = $event;
                            }),
                            placeholder: "题目类型",
                            style: {
                              "width": "100%"
                            },
                            onChange: typeChange
                          }, {
                            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                              return [((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)([{
                                name: '单选题',
                                type: 0
                              }, {
                                name: '多选题',
                                type: 1
                              }, {
                                name: '判断题',
                                type: 2
                              }, {
                                name: '填空题',
                                type: 3
                              }, {
                                name: '主观题',
                                type: 4
                              }], function (item) {
                                return (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_option, {
                                  key: item.type,
                                  label: item.name,
                                  value: item.type
                                }, null, 8, ["label", "value"]);
                              }), 64))];
                            }),
                            _: 1
                          }, 8, ["disabled", "modelValue"])];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_col, {
                    span: 12
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "题目",
                        prop: "questionname"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_input, {
                            readonly: !isAdd.value,
                            modelValue: form.value.questionname,
                            "onUpdate:modelValue": _cache[1] || (_cache[1] = function ($event) {
                              return form.value.questionname = $event;
                            }),
                            placeholder: "题目",
                            type: "textarea"
                          }, null, 8, ["readonly", "modelValue"])];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  }), form.value.type == 0 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_col, {
                    key: 0,
                    span: 24
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "选项",
                        prop: "optionList"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(form.value.optionList, function (item, index) {
                            return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_input, {
                              "class": "list_inpGroup",
                              readonly: !isAdd.value,
                              key: index,
                              modelValue: item.text,
                              "onUpdate:modelValue": function onUpdateModelValue($event) {
                                return item.text = $event;
                              },
                              style: {
                                "margin-bottom": "6px"
                              },
                              placeholder: "\u9009\u9879".concat(codeChange(index))
                            }, (0,runtime_core_esm_bundler/* createSlots */.eX)({
                              prepend: (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                                return [(0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(codeChange(index)), 1)];
                              }),
                              _: 2
                            }, [isAdd.value ? {
                              name: "append",
                              fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                                return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_button, {
                                  icon: "Delete",
                                  onClick: function onClick($event) {
                                    return delOption(index);
                                  }
                                }, null, 8, ["onClick"])];
                              }),
                              key: "0"
                            } : undefined]), 1032, ["readonly", "modelValue", "onUpdate:modelValue", "placeholder"]);
                          }), 128)), form.value.optionList.length < ['A', 'B', 'C', 'D'].length && isAdd.value ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_button, {
                            circle: "",
                            icon: "Plus",
                            type: "success",
                            onClick: addOption
                          })])) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), form.value.type == 0 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_col, {
                    key: 1,
                    span: 12
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "答案",
                        prop: "answer"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_select, {
                            "class": "list_sel",
                            disabled: !isAdd.value,
                            modelValue: form.value.answer,
                            "onUpdate:modelValue": _cache[2] || (_cache[2] = function ($event) {
                              return form.value.answer = $event;
                            }),
                            placeholder: "答案"
                          }, {
                            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                              return [((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(form.value.optionList, function (item, index) {
                                return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_option, {
                                  label: codeChange(index),
                                  value: codeChange(index)
                                }, null, 8, ["label", "value"]);
                              }), 256))];
                            }),
                            _: 1
                          }, 8, ["disabled", "modelValue"])];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), form.value.type == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_col, {
                    key: 2,
                    span: 12
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "选项",
                        prop: "optionList"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(form.value.optionList, function (item, index) {
                            return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_input, {
                              "class": "list_inpGroup",
                              readonly: !isAdd.value,
                              key: index,
                              modelValue: item.text,
                              "onUpdate:modelValue": function onUpdateModelValue($event) {
                                return item.text = $event;
                              },
                              style: {
                                "margin-bottom": "6px"
                              },
                              placeholder: "\u9009\u9879".concat(codeChange(index))
                            }, (0,runtime_core_esm_bundler/* createSlots */.eX)({
                              prepend: (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                                return [(0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(codeChange(index)), 1)];
                              }),
                              _: 2
                            }, [isAdd.value ? {
                              name: "append",
                              fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                                return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_button, {
                                  icon: "Delete",
                                  onClick: function onClick($event) {
                                    return delOption(index);
                                  }
                                }, null, 8, ["onClick"])];
                              }),
                              key: "0"
                            } : undefined]), 1032, ["readonly", "modelValue", "onUpdate:modelValue", "placeholder"]);
                          }), 128)), form.value.optionList.length < ['A', 'B', 'C', 'D'].length && isAdd.value ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_2, [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_button, {
                            circle: "",
                            icon: "Plus",
                            type: "success",
                            onClick: addOption
                          })])) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), form.value.type == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_col, {
                    key: 3,
                    span: 12
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "答案",
                        prop: "answers"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_select, {
                            "class": "list_sel",
                            disabled: !isAdd.value,
                            modelValue: form.value.answers,
                            "onUpdate:modelValue": _cache[3] || (_cache[3] = function ($event) {
                              return form.value.answers = $event;
                            }),
                            placeholder: "答案",
                            multiple: "",
                            onChange: answerChange
                          }, {
                            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                              return [((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(form.value.optionList, function (item, index) {
                                return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_option, {
                                  label: codeChange(index),
                                  value: codeChange(index)
                                }, null, 8, ["label", "value"]);
                              }), 256))];
                            }),
                            _: 1
                          }, 8, ["disabled", "modelValue"])];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), form.value.type == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_col, {
                    key: 4,
                    span: 12
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "答案",
                        prop: "answers"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_select, {
                            "class": "list_sel",
                            disabled: !isAdd.value,
                            modelValue: form.value.answer,
                            "onUpdate:modelValue": _cache[4] || (_cache[4] = function ($event) {
                              return form.value.answer = $event;
                            }),
                            placeholder: "答案"
                          }, {
                            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                              return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_option, {
                                label: "对",
                                value: "A"
                              }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_option, {
                                label: "错",
                                value: "B"
                              })];
                            }),
                            _: 1
                          }, 8, ["disabled", "modelValue"])];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), form.value.type == 3 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_col, {
                    key: 5,
                    span: 12
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "答案",
                        prop: "answers"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_input, {
                            readonly: !isAdd.value,
                            modelValue: form.value.answer,
                            "onUpdate:modelValue": _cache[5] || (_cache[5] = function ($event) {
                              return form.value.answer = $event;
                            }),
                            type: "textarea",
                            placeholder: "答案"
                          }, null, 8, ["readonly", "modelValue"])];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_col, {
                    span: 24
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "解析",
                        prop: "analysis"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_input, {
                            readonly: !isAdd.value,
                            modelValue: form.value.analysis,
                            "onUpdate:modelValue": _cache[6] || (_cache[6] = function ($event) {
                              return form.value.analysis = $event;
                            }),
                            placeholder: "解析",
                            type: "textarea"
                          }, null, 8, ["readonly", "modelValue"])];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_col, {
                    span: 12
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "分值",
                        prop: "score"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_input, {
                            "class": "list_inp",
                            readonly: !isAdd.value,
                            modelValue: form.value.score,
                            "onUpdate:modelValue": _cache[7] || (_cache[7] = function ($event) {
                              return form.value.score = $event;
                            }),
                            placeholder: "分值",
                            type: "number"
                          }, null, 8, ["readonly", "modelValue"])];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_col, {
                    span: 12
                  }, {
                    "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form_item, {
                        label: "排序",
                        prop: "sequence"
                      }, {
                        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_input, {
                            "class": "list_inp",
                            readonly: !isAdd.value,
                            modelValue: form.value.sequence,
                            "onUpdate:modelValue": _cache[8] || (_cache[8] = function ($event) {
                              return form.value.sequence = $event;
                            }),
                            placeholder: "排序",
                            type: "number",
                            min: 1,
                            max: 20
                          }, null, 8, ["readonly", "modelValue"])];
                        }),
                        _: 1
                      })];
                    }),
                    _: 1
                  })];
                }),
                _: 1
              })];
            }),
            _: 1
          }, 8, ["model", "rules"])];
        }),
        _: 2
      }, [isAdd.value ? {
        name: "footer",
        fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_3, [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_button, {
            "class": "cancel_btn",
            onClick: closeClick
          }, {
            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
              return (0,toConsumableArray/* default */.A)(_cache[10] || (_cache[10] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("取消", -1)]));
            }),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_button, {
            "class": "confirm_btn",
            type: "primary",
            onClick: save
          }, {
            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
              return (0,toConsumableArray/* default */.A)(_cache[11] || (_cache[11] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)(" 提交 ", -1)]));
            }),
            _: 1
          })])];
        }),
        key: "0"
      } : undefined]), 1032, ["modelValue", "title"])]);
    };
  }
});
;// ./src/views/exam/examquestionbank/formModel.vue?vue&type=script&setup=true&lang=js
 
;// ./src/views/exam/examquestionbank/formModel.vue



const __exports__ = formModelvue_type_script_setup_true_lang_js;

/* harmony default export */ const formModel = (__exports__);
;// ../../../../../../../node_modules_admin/5/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_admin/5/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_admin/5/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/exam/examquestionbank/list.vue?vue&type=script&setup=true&lang=js
















var listvue_type_script_setup_true_lang_js_hoisted_1 = {
  "class": "center_view"
};
var listvue_type_script_setup_true_lang_js_hoisted_2 = {
  "class": "list_search_view"
};
var listvue_type_script_setup_true_lang_js_hoisted_3 = {
  "class": "search_view"
};
var _hoisted_4 = {
  "class": "search_box"
};
var _hoisted_5 = {
  "class": "search_btn_view"
};
var _hoisted_6 = {
  "class": "btn_view"
};
var _hoisted_7 = ["title"];




var listvue_type_script_setup_true_lang_js_formName = '试题库';
//列表数据

/* harmony default export */ const listvue_type_script_setup_true_lang_js = ({
  __name: 'list',
  setup: function setup(__props) {
    var _getCurrentInstance;
    var context = (_getCurrentInstance = (0,runtime_core_esm_bundler/* getCurrentInstance */.nI)()) === null || _getCurrentInstance === void 0 ? void 0 : _getCurrentInstance.appContext.config.globalProperties;
    var list = (0,reactivity_esm_bundler/* ref */.KR)(null);
    var table = (0,reactivity_esm_bundler/* ref */.KR)(null);
    var listQuery = (0,reactivity_esm_bundler/* ref */.KR)({
      page: 1,
      limit: 20,
      sort: 'id',
      order: 'desc'
    });
    var searchQuery = (0,reactivity_esm_bundler/* ref */.KR)({
      questionname: ''
    });
    var selRows = (0,reactivity_esm_bundler/* ref */.KR)([]);
    var listLoading = (0,reactivity_esm_bundler/* ref */.KR)(false);
    var listChange = function listChange(row) {
      (0,runtime_core_esm_bundler/* nextTick */.dY)(function () {
        table.value.toggleRowSelection(row);
      });
    };
    var searchClick = function searchClick() {
      listQuery.value.page = 1;
      getList();
    };
    var formRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
    var formModelChange = function formModelChange() {
      searchClick();
    };
    var addClick = function addClick() {
      formRef.value.init();
    };
    var editClick = function editClick() {
      var id = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      if (id) {
        formRef.value.init(id, 'edit');
        return;
      }
      if (selRows.value.length) {
        formRef.value.init(selRows.value[0].id, 'edit');
      }
    };
    //列表
    var getList = function getList() {
      listLoading.value = true;
      var params = JSON.parse(JSON.stringify(listQuery.value));
      if (searchQuery.value.questionname) {
        params['questionname'] = '%' + searchQuery.value.questionname + '%';
      }
      context === null || context === void 0 || context.$http({
        url: "examquestionbank/page",
        method: 'get',
        params: params
      }).then(function (res) {
        listLoading.value = false;
        list.value = res.data.data.list;
        total.value = Number(res.data.data.total);
      });
    };
    getList();
    //多选
    var handleSelectionChange = function handleSelectionChange(e) {
      selRows.value = e;
    };
    //分页
    var total = (0,reactivity_esm_bundler/* ref */.KR)(0);
    var layouts = (0,reactivity_esm_bundler/* ref */.KR)(["total", "prev", "pager", "next", "sizes"]);
    var sizeChange = function sizeChange(size) {
      listQuery.value.limit = size;
      getList();
    };
    var currentChange = function currentChange(page) {
      listQuery.value.page = page;
      getList();
    };
    //权限验证
    var btnAuth = function btnAuth(e, a) {
      return context === null || context === void 0 ? void 0 : context.$toolUtil.isAuth(e, a);
    };
    //删
    var delClick = function delClick(id) {
      var ids = (0,reactivity_esm_bundler/* ref */.KR)([]);
      if (id) {
        ids.value = [id];
      } else {
        if (selRows.value.length) {
          for (var x in selRows.value) {
            ids.value.push(selRows.value[x].id);
          }
        } else {
          return false;
        }
      }
      ElMessageBox.confirm("\u662F\u5426\u5220\u9664\u9009\u4E2D\u9898\u76EE", '提示', {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning'
      }).then(function () {
        context === null || context === void 0 || context.$http({
          url: "examquestionbank/delete",
          method: 'post',
          data: ids.value
        }).then(function (res) {
          context.$message.success('删除成功');
          getList();
        });
      })["catch"](function (_) {});
    };
    var formatRichText = function formatRichText(str) {
      return str ? str.replace(/^<p>|<\/p>$/g, '') : '';
    };
    //导出选中数据
    var exportClick = function exportClick() {
      __webpack_require__.e(/* import() */ 40).then(__webpack_require__.bind(__webpack_require__, 8659)).then(function (excel) {
        var tHeader = ["试题名称", "选项，json字符串", "分值", "正确答案", "答案解析", "试题类型", "试题排序，值越大排越前面"];
        var filterVal = ["questionname", "options", "score", "answer", "analysis", "type", "sequence"];
        excel.export_json_to_excel2(tHeader, selRows.value, filterVal, listvue_type_script_setup_true_lang_js_formName);
      });
    };
    //打印
    var printClick = function printClick() {
      var data = [];
      list.value.forEach(function (item) {
        var typeName = '';
        switch (item.type) {
          case 0:
            typeName = '单选题';
            break;
          case 1:
            typeName = '多选题';
            break;
          case 2:
            typeName = '判断题';
            break;
          case 3:
            typeName = '填空题';
            break;
          case 4:
            typeName = '主观题';
            break;
        }
        data.push({
          questionname: item.questionname,
          type: typeName,
          options: item.options,
          score: item.score,
          answer: item.answer,
          analysis: item.analysis
        });
      });
      printJS({
        printable: data,
        properties: [{
          field: 'questionname',
          displayName: '题目名称',
          columnSize: 1
        }, {
          field: 'type',
          displayName: '题目类型',
          columnSize: 1
        }, {
          field: 'options',
          displayName: '选项',
          columnSize: 1
        }, {
          field: 'score',
          displayName: '分值',
          columnSize: 1
        }, {
          field: 'answer',
          displayName: '正确答案',
          columnSize: 1
        }, {
          field: 'analysis',
          displayName: '答案解析',
          columnSize: 1
        }],
        type: 'json',
        header: '试卷题目',
        gridStyle: 'border: 1px solid #3971A5; text-align: center; padding: 6px 10px',
        gridHeaderStyle: 'color: #000; border: 1px solid #3971A5; padding: 6px 10px'
      });
    };
    return function (_ctx, _cache) {
      var _component_el_input = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-input");
      var _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-button");
      var _component_el_form = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-form");
      var _component_el_table_column = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-table-column");
      var _component_el_tag = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-tag");
      var _component_el_table = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-table");
      var _component_el_pagination = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("el-pagination");
      var _directive_loading = (0,runtime_core_esm_bundler/* resolveDirective */.gN)("loading");
      return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", listvue_type_script_setup_true_lang_js_hoisted_1, [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", listvue_type_script_setup_true_lang_js_hoisted_2, [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_form, {
        model: searchQuery.value,
        "class": "search_form"
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", listvue_type_script_setup_true_lang_js_hoisted_3, [_cache[4] || (_cache[4] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
            "class": "search_label"
          }, " 题目： ", -1)), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_input, {
            "class": "search_inp",
            modelValue: searchQuery.value.questionname,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
              return searchQuery.value.questionname = $event;
            }),
            placeholder: "题目名称",
            clearable: ""
          }, null, 8, ["modelValue"])])]), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_button, {
            "class": "search_btn",
            type: "primary",
            onClick: _cache[1] || (_cache[1] = function ($event) {
              return searchClick();
            }),
            size: "small"
          }, {
            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
              return (0,toConsumableArray/* default */.A)(_cache[5] || (_cache[5] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("搜索", -1)]));
            }),
            _: 1
          })])];
        }),
        _: 1
      }, 8, ["model"]), _cache[10] || (_cache[10] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("br", null, null, -1)), (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, [btnAuth('examquestionbank', '新增') ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_button, {
        key: 0,
        "class": "add_btn",
        type: "success",
        onClick: addClick
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[6] || (_cache[6] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)(" 新增 ", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_button, {
        "class": "del_btn",
        type: "danger",
        disabled: selRows.value.length ? false : true,
        onClick: _cache[2] || (_cache[2] = function ($event) {
          return delClick(null);
        })
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[7] || (_cache[7] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)(" 删除 ", -1)]));
        }),
        _: 1
      }, 8, ["disabled"]), btnAuth('examquestionbank', '导出') ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_button, {
        key: 1,
        "class": "other_btn",
        type: "default",
        disabled: selRows.value.length ? false : true,
        onClick: exportClick
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[8] || (_cache[8] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)(" 导出 ", -1)]));
        }),
        _: 1
      }, 8, ["disabled"])) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), btnAuth('examquestionbank', '打印') ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_button, {
        key: 2,
        "class": "other_btn",
        type: "default",
        onClick: printClick
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return (0,toConsumableArray/* default */.A)(_cache[9] || (_cache[9] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)(" 打印 ", -1)]));
        }),
        _: 1
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)])]), btnAuth('examquestionbank', '查看') ? (0,runtime_core_esm_bundler/* withDirectives */.bo)(((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_table, {
        key: 0,
        border: "",
        stripe: false,
        onSelectionChange: handleSelectionChange,
        ref_key: "table",
        ref: table,
        data: list.value,
        onRowClick: listChange
      }, {
        "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
          return [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_table_column, {
            resizable: true,
            align: "left",
            "header-align": "left",
            type: "selection",
            width: "55"
          }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_table_column, {
            resizable: true,
            sortable: false,
            align: "left",
            "header-align": "left",
            prop: "questionname",
            label: "题目名称"
          }, {
            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function (scope) {
              return [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", {
                style: {
                  "white-space": "nowrap",
                  "overflow": "hidden"
                },
                title: scope.row.questionname
              }, (0,shared_esm_bundler/* toDisplayString */.v_)(formatRichText(scope.row.questionname)), 9, _hoisted_7)];
            }),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_table_column, {
            resizable: true,
            sortable: false,
            align: "left",
            "header-align": "left",
            prop: "score",
            label: "分值"
          }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_table_column, {
            resizable: true,
            sortable: false,
            align: "left",
            "header-align": "left",
            prop: "answer",
            label: "答案"
          }, {
            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function (scope) {
              return [scope.row.type == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
                key: 0
              }, [(0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(scope.row.answer == 'A' ? '对' : '错'), 1)], 64)) : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
                key: 1
              }, [(0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(scope.row.answer), 1)], 64))];
            }),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_table_column, {
            resizable: true,
            sortable: false,
            align: "left",
            "header-align": "left",
            prop: "type",
            label: "类型"
          }, {
            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function (scope) {
              return [scope.row.type == 0 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
                key: 0,
                type: "success"
              }, {
                "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                  return (0,toConsumableArray/* default */.A)(_cache[11] || (_cache[11] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("单选题", -1)]));
                }),
                _: 1
              })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), scope.row.type == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
                key: 1,
                type: "warning"
              }, {
                "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                  return (0,toConsumableArray/* default */.A)(_cache[12] || (_cache[12] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("多选题", -1)]));
                }),
                _: 1
              })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), scope.row.type == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
                key: 2,
                type: "danger"
              }, {
                "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                  return (0,toConsumableArray/* default */.A)(_cache[13] || (_cache[13] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("判断题", -1)]));
                }),
                _: 1
              })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), scope.row.type == 3 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
                key: 3,
                type: "info"
              }, {
                "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                  return (0,toConsumableArray/* default */.A)(_cache[14] || (_cache[14] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("填空题", -1)]));
                }),
                _: 1
              })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), scope.row.type == 4 ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_tag, {
                key: 4
              }, {
                "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                  return (0,toConsumableArray/* default */.A)(_cache[15] || (_cache[15] = [(0,runtime_core_esm_bundler/* createTextVNode */.eW)("主观题", -1)]));
                }),
                _: 1
              })) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)];
            }),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_table_column, {
            label: "操作",
            width: "300",
            resizable: true,
            sortable: false,
            align: "left",
            "header-align": "left"
          }, {
            "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function (scope) {
              return [btnAuth('examquestionbank', '修改') ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_button, {
                key: 0,
                "class": "edit_btn",
                type: "primary",
                onClick: function onClick($event) {
                  return editClick(scope.row.id);
                }
              }, {
                "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                  return (0,toConsumableArray/* default */.A)(_cache[16] || (_cache[16] = [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("i", {
                    "class": "iconfont icon-xiugai2"
                  }, null, -1), (0,runtime_core_esm_bundler/* createTextVNode */.eW)(" 修改 ", -1)]));
                }),
                _: 1
              }, 8, ["onClick"])) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), btnAuth('examquestionbank', '删除') ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_el_button, {
                key: 1,
                "class": "del_btn",
                type: "danger",
                onClick: function onClick($event) {
                  return delClick(scope.row.id);
                }
              }, {
                "default": (0,runtime_core_esm_bundler/* withCtx */.k6)(function () {
                  return (0,toConsumableArray/* default */.A)(_cache[17] || (_cache[17] = [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("i", {
                    "class": "iconfont icon-shanchu1"
                  }, null, -1), (0,runtime_core_esm_bundler/* createTextVNode */.eW)(" 删除 ", -1)]));
                }),
                _: 1
              }, 8, ["onClick"])) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)];
            }),
            _: 1
          })];
        }),
        _: 1
      }, 8, ["data"])), [[_directive_loading, listLoading.value]]) : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_el_pagination, {
        background: "",
        layout: layouts.value.join(','),
        total: total.value,
        "page-size": listQuery.value.limit,
        "current-page": listQuery.value.page,
        "onUpdate:currentPage": _cache[3] || (_cache[3] = function ($event) {
          return listQuery.value.page = $event;
        }),
        "prev-text": "<",
        "next-text": ">",
        "hide-on-single-page": false,
        "page-sizes": [10, 20, 30, 40, 50, 100],
        onSizeChange: sizeChange,
        onCurrentChange: currentChange
      }, null, 8, ["layout", "total", "page-size", "current-page"]), (0,runtime_core_esm_bundler/* createVNode */.bF)(formModel, {
        ref_key: "formRef",
        ref: formRef,
        onFormModelChange: formModelChange
      }, null, 512)]);
    };
  }
});
;// ./src/views/exam/examquestionbank/list.vue?vue&type=script&setup=true&lang=js
 
;// ./src/views/exam/examquestionbank/list.vue



const list_exports_ = listvue_type_script_setup_true_lang_js;

/* harmony default export */ const list = (list_exports_);

/***/ })

}]);
//# sourceMappingURL=335.8b853e46.js.map