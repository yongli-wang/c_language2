"use strict";
(self["webpackChunkvue3_nf0"] = self["webpackChunkvue3_nf0"] || []).push([[144],{

/***/ 3144:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ examfailrecord; }
});

// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(67);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(8506);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(8465);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/vue-router/dist/vue-router.esm-bundler.js
var vue_router_esm_bundler = __webpack_require__(4904);
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/5/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_front/5/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/exam/examfailrecord.vue?vue&type=script&setup=true&lang=js

const _hoisted_1 = {
  class: "list-page"
};
const _hoisted_2 = {
  class: "breadcrumb-wrapper",
  style: {
    "width": "100%"
  }
};
const _hoisted_3 = {
  key: 0,
  class: "back_view"
};
const _hoisted_4 = {
  class: "list-box"
};
const _hoisted_5 = {
  class: "list_search"
};
const _hoisted_6 = {
  class: "search_view"
};
const _hoisted_7 = {
  class: "search_box"
};
const _hoisted_8 = {
  class: "search_view"
};
const _hoisted_9 = {
  class: "search_box"
};
const _hoisted_10 = {
  class: "search_btn_view"
};
const _hoisted_11 = {
  class: "table_view"
};
const _hoisted_12 = {
  key: 0
};
const _hoisted_13 = {
  key: 1
};


const tableName = 'examfailrecord';
const blockName = '考试';
const formName = '错题本';
/* harmony default export */ var examfailrecordvue_type_script_setup_true_lang_js = ({
  __name: 'examfailrecord',
  setup(__props) {
    const context = (0,runtime_core_esm_bundler/* getCurrentInstance */.FN)()?.appContext.config.globalProperties;
    //基础信息
    const router = (0,vue_router_esm_bundler/* useRouter */.tv)();
    const route = (0,vue_router_esm_bundler/* useRoute */.yj)();
    //基础信息
    const listLoading = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const list = (0,reactivity_esm_bundler/* ref */.iH)([]);
    //分页
    const layouts = (0,reactivity_esm_bundler/* ref */.iH)(["total", "prev", "pager", "next", "sizes"]);
    const total = (0,reactivity_esm_bundler/* ref */.iH)(0);
    const sizeChange = size => {
      listQuery.value.limit = size;
      getList();
    };
    const currentChange = page => {
      listQuery.value.page = page;
      getList();
    };
    //分页
    //搜索
    const searchClick = () => {
      listQuery.value.page = 1;
      getList();
    };
    const table = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const listChange = row => {
      (0,runtime_core_esm_bundler/* nextTick */.Y3)(() => {
        table.value.clearSelection();
        table.value.toggleRowSelection(row);
      });
    };
    const listQuery = (0,reactivity_esm_bundler/* ref */.iH)({
      page: 1,
      limit: 20,
      sort: 'id',
      userid: context?.$toolUtil.storageGet('userid'),
      myscore: 0
    });
    const searchQuery = (0,reactivity_esm_bundler/* ref */.iH)({});
    const selRows = (0,reactivity_esm_bundler/* ref */.iH)([]);
    //多选
    const handleSelectionChange = e => {
      selRows.value = e;
    };
    //列表
    const getList = () => {
      listLoading.value = true;
      let params = JSON.parse(JSON.stringify(listQuery.value));
      if (searchQuery.value.papername && searchQuery.value.papername != '') {
        params['papername'] = '%' + searchQuery.value.papername + '%';
      }
      if (searchQuery.value.questionname && searchQuery.value.questionname != '') {
        params['questionname'] = '%' + searchQuery.value.questionname + '%';
      }
      context?.$http({
        url: `examrecord/page`,
        method: 'get',
        params: params
      }).then(res => {
        listLoading.value = false;
        list.value = res.data.data.list;
        total.value = Number(res.data.data.total);
      });
    };
    //判断是否从个人中心跳转
    const centerType = (0,reactivity_esm_bundler/* ref */.iH)(false);
    //返回
    const backClick = () => {
      router.push(`/index/${context?.$toolUtil.storageGet('frontSessionTable')}Center`);
    };
    const formatRichText = str => {
      return str ? str.replace(/^<p>|<\/p>$/g, '') : '';
    };
    const init = () => {
      if (route.query.centerType) {
        centerType.value = true;
      }
      getList();
    };
    init();
    return (_ctx, _cache) => {
      const _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-button");
      const _component_el_input = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-input");
      const _component_el_table_column = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-table-column");
      const _component_el_table = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-table");
      const _component_el_pagination = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-pagination");
      const _directive_loading = (0,runtime_core_esm_bundler/* resolveDirective */.Q2)("loading");
      return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_1, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_2, [centerType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_3, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        class: "back_btn",
        onClick: backClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[3] || (_cache[3] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("返回", -1)])),
        _: 1,
        __: [3]
      })])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_4, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_5, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_6, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "search_label"
      }, (0,shared_esm_bundler/* toDisplayString */.zw)(blockName) + "名称： "), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_7, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_input, {
        class: "search_inp",
        modelValue: searchQuery.value.papername,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => searchQuery.value.papername = $event),
        placeholder: "请输入",
        size: "small",
        clearable: ""
      }, null, 8, ["modelValue"])])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_8, [_cache[4] || (_cache[4] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "search_label"
      }, " 题目名称： ", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_9, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_input, {
        class: "search_inp",
        modelValue: searchQuery.value.questionname,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => searchQuery.value.questionname = $event),
        placeholder: "题目名称",
        size: "small",
        clearable: ""
      }, null, 8, ["modelValue"])])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_10, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        class: "search_btn",
        type: "primary",
        onClick: searchClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[5] || (_cache[5] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("搜索", -1)])),
        _: 1,
        __: [5]
      })])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_11, [(0,runtime_core_esm_bundler/* withDirectives */.wy)(((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_table, {
        border: "",
        stripe: false,
        onSelectionChange: handleSelectionChange,
        ref_key: "table",
        ref: table,
        data: list.value,
        onRowClick: listChange
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          type: "selection",
          width: "55",
          resizable: true,
          align: "center",
          "header-align": "center"
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          label: "序号",
          width: "120",
          resizable: true,
          align: "center",
          "header-align": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.$index + 1), 1)]),
          _: 1
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          label: "C语言题库名称",
          resizable: true,
          align: "center",
          "header-align": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.papername), 1)]),
          _: 1
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          label: "题目名称",
          resizable: true,
          align: "center",
          "header-align": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(formatRichText(scope.row.questionname)), 1)]),
          _: 1
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          label: "考生答案",
          resizable: true,
          align: "center",
          "header-align": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.type != 2 ? scope.row.myanswer : {
            'A': '对',
            'B': '错'
          }[scope.row.myanswer]), 1)]),
          _: 1
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          label: "正确答案",
          resizable: true,
          align: "center",
          "header-align": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [scope.row.type < 4 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, {
            key: 0
          }, [scope.row.type == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("span", _hoisted_12, (0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.answer == 'A' ? '对' : '错'), 1)) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("span", _hoisted_13, (0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.answer), 1))], 64)) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]),
          _: 1
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          label: "解析",
          resizable: true,
          align: "center",
          "header-align": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.analysis), 1)]),
          _: 1
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          label: "考试时间",
          resizable: true,
          align: "center",
          "header-align": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.addtime), 1)]),
          _: 1
        })]),
        _: 1
      }, 8, ["data"])), [[_directive_loading, listLoading.value]])]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_pagination, {
        background: "",
        layout: layouts.value.join(','),
        total: total.value,
        "page-size": listQuery.value.limit,
        "current-page": listQuery.value.page,
        "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => listQuery.value.page = $event),
        "prev-text": "上一页",
        "next-text": "下一页",
        "hide-on-single-page": false,
        onSizeChange: sizeChange,
        onCurrentChange: currentChange
      }, null, 8, ["layout", "total", "page-size", "current-page"])])]);
    };
  }
});
;// CONCATENATED MODULE: ./src/views/pages/exam/examfailrecord.vue?vue&type=script&setup=true&lang=js
 
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/5/node_modules/mini-css-extract-plugin/dist/loader.js??clonedRuleSet-22.use[0]!../../../../../../../node_modules_front/5/node_modules/css-loader/dist/cjs.js??clonedRuleSet-22.use[1]!../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/stylePostLoader.js!../../../../../../../node_modules_front/5/node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-22.use[2]!../../../../../../../node_modules_front/5/node_modules/sass-loader/dist/cjs.js??clonedRuleSet-22.use[3]!../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/exam/examfailrecord.vue?vue&type=style&index=0&id=3d80fc69&lang=scss&scoped=true
// extracted by mini-css-extract-plugin

;// CONCATENATED MODULE: ./src/views/pages/exam/examfailrecord.vue?vue&type=style&index=0&id=3d80fc69&lang=scss&scoped=true

// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(4046);
;// CONCATENATED MODULE: ./src/views/pages/exam/examfailrecord.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.Z)(examfailrecordvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-3d80fc69"]])

/* harmony default export */ var examfailrecord = (__exports__);

/***/ })

}]);
//# sourceMappingURL=144.e36c16ff.js.map