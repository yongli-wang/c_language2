"use strict";
(self["webpackChunkvue3_nf0"] = self["webpackChunkvue3_nf0"] || []).push([[376],{

/***/ 4376:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ exampaperList; }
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
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/5/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_front/5/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/exam/exampaperList.vue?vue&type=script&setup=true&lang=js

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
  class: "bread_view"
};
const _hoisted_5 = {
  class: "list-box"
};
const _hoisted_6 = {
  class: "list_search"
};
const _hoisted_7 = {
  class: "search_view"
};
const _hoisted_8 = {
  class: "search_box"
};
const _hoisted_9 = {
  class: "search_btn_view"
};
const _hoisted_10 = {
  class: "table_view"
};



const tableName = 'exampaper';
const formName = '考试';
/* harmony default export */ var exampaperListvue_type_script_setup_true_lang_js = ({
  __name: 'exampaperList',
  setup(__props) {
    const store = (0,vuex_esm_bundler/* useStore */.oR)();
    const user = (0,runtime_core_esm_bundler/* computed */.Fl)(() => store.getters['user/session']);
    const context = (0,runtime_core_esm_bundler/* getCurrentInstance */.FN)()?.appContext.config.globalProperties;
    const router = (0,vue_router_esm_bundler/* useRouter */.tv)();
    const route = (0,vue_router_esm_bundler/* useRoute */.yj)();

    //基础信息
    const breadList = (0,reactivity_esm_bundler/* ref */.iH)([{
      name: formName
    }]);
    //基础信息
    (0,runtime_core_esm_bundler/* onMounted */.bv)(() => {});
    //列表数据
    const list = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const table = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const listQuery = (0,reactivity_esm_bundler/* ref */.iH)({
      page: 1,
      limit: 20,
      sort: 'id',
      status: 1
    });
    const searchQuery = (0,reactivity_esm_bundler/* ref */.iH)({});
    const selRows = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const listLoading = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const listChange = row => {
      (0,runtime_core_esm_bundler/* nextTick */.Y3)(() => {
        table.value.clearSelection();
        table.value.toggleRowSelection(row);
      });
    };
    //列表
    const getList = () => {
      listLoading.value = true;
      let params = JSON.parse(JSON.stringify(listQuery.value));
      params['sort'] = 'id';
      params['order'] = 'desc';
      if (searchQuery.value.name && searchQuery.value.name != '') {
        params['name'] = '%' + searchQuery.value.name + '%';
      }
      if (searchQuery.value.name && searchQuery.value.name != '') {
        params.name = '%' + searchQuery.value.name + '%';
      }
      context?.$http({
        url: `${tableName}/list`,
        method: 'get',
        params: params
      }).then(res => {
        listLoading.value = false;
        list.value = res.data.data.list;
        total.value = Number(res.data.data.total);
      });
    };
    //多选
    const handleSelectionChange = e => {
      selRows.value = e;
    };
    //列表数据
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
    //开始考试
    const examClick = id => {
      if (id) {
        context?.$http({
          url: `examrecord/deleteRecords?userid=${context?.$toolUtil.storageGet('userid')}&&paperid=${id}`,
          method: 'post'
        });
        router.push(`/examination?id=${id}`);
      }
    };
    //表单

    //判断是否从个人中心跳转
    const centerType = (0,reactivity_esm_bundler/* ref */.iH)(false);
    //返回
    const backClick = () => {
      router.push(`/index/${context?.$toolUtil.storageGet('frontSessionTable')}Center`);
    };
    const exampaperStatusFormatter = (row, column) => {
      var temp = '';
      // 处理逻辑 保存接口 数据，进行匹配 name
      switch (row.status - 0) {
        case 0:
          temp = '禁用';
          break;
        case 1:
          temp = '启用';
          break;
      }
      return temp;
    };
    //下拉列表
    //初始化
    const init = async () => {
      if (route.query.centerType) {
        centerType.value = true;
      }
      if (context.$toolUtil.storageGet('frontToken')) {
        await store.dispatch('user/getSession');
      }
      getList();
    };
    init();
    return (_ctx, _cache) => {
      const _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-button");
      const _component_el_breadcrumb_item = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-breadcrumb-item");
      const _component_el_breadcrumb = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-breadcrumb");
      const _component_el_input = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-input");
      const _component_el_table_column = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-table-column");
      const _component_el_table = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-table");
      const _component_el_pagination = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-pagination");
      const _directive_loading = (0,runtime_core_esm_bundler/* resolveDirective */.Q2)("loading");
      return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_1, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_2, [centerType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_3, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        class: "back_btn",
        onClick: backClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[2] || (_cache[2] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("返回", -1)])),
        _: 1,
        __: [2]
      })])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_4, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_breadcrumb, {
        separator: ">",
        class: "breadcrumb"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_breadcrumb_item, {
          class: "first_breadcrumb",
          to: {
            path: '/'
          }
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[3] || (_cache[3] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("首页", -1)])),
          _: 1,
          __: [3]
        }), ((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, (0,runtime_core_esm_bundler/* renderList */.Ko)(breadList.value, (item, index) => {
          return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_breadcrumb_item, {
            class: "second_breadcrumb",
            key: index
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(item.name), 1)]),
            _: 2
          }, 1024);
        }), 128))]),
        _: 1
      })])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_5, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_6, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_7, [_cache[4] || (_cache[4] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "search_label"
      }, " 试卷名称： ", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_8, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_input, {
        class: "search_inp",
        modelValue: searchQuery.value.name,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => searchQuery.value.name = $event),
        placeholder: "试卷名称",
        clearable: ""
      }, null, 8, ["modelValue"])])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_9, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        class: "search_btn",
        type: "primary",
        onClick: searchClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[5] || (_cache[5] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("搜索", -1)])),
        _: 1,
        __: [5]
      })])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_10, [(0,runtime_core_esm_bundler/* withDirectives */.wy)(((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_table, {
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
          label: "试卷名称",
          resizable: true,
          align: "center",
          "header-align": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.name), 1)]),
          _: 1
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          label: "考试时长(分钟)",
          resizable: true,
          align: "center",
          "header-align": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.time), 1)]),
          _: 1
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          label: "试卷状态",
          formatter: exampaperStatusFormatter,
          resizable: true,
          align: "center",
          "header-align": "center"
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
          label: "操作",
          "class-name": "operation-cell",
          resizable: true,
          align: "center",
          "header-align": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
            class: "exam_btn",
            onClick: $event => examClick(scope.row.id),
            size: "small"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[6] || (_cache[6] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("开始考试", -1)])),
            _: 2,
            __: [6]
          }, 1032, ["onClick"])]),
          _: 1
        })]),
        _: 1
      }, 8, ["data"])), [[_directive_loading, listLoading.value]])]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_pagination, {
        background: "",
        layout: layouts.value.join(','),
        total: total.value,
        "page-size": listQuery.value.limit,
        "current-page": listQuery.value.page,
        "onUpdate:currentPage": _cache[1] || (_cache[1] = $event => listQuery.value.page = $event),
        "prev-text": "上一页",
        "next-text": "下一页",
        "hide-on-single-page": false,
        onSizeChange: sizeChange,
        onCurrentChange: currentChange
      }, null, 8, ["layout", "total", "page-size", "current-page"])])]);
    };
  }
});
;// CONCATENATED MODULE: ./src/views/pages/exam/exampaperList.vue?vue&type=script&setup=true&lang=js
 
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/5/node_modules/mini-css-extract-plugin/dist/loader.js??clonedRuleSet-22.use[0]!../../../../../../../node_modules_front/5/node_modules/css-loader/dist/cjs.js??clonedRuleSet-22.use[1]!../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/stylePostLoader.js!../../../../../../../node_modules_front/5/node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-22.use[2]!../../../../../../../node_modules_front/5/node_modules/sass-loader/dist/cjs.js??clonedRuleSet-22.use[3]!../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/exam/exampaperList.vue?vue&type=style&index=0&id=33635c64&lang=scss&scoped=true
// extracted by mini-css-extract-plugin

;// CONCATENATED MODULE: ./src/views/pages/exam/exampaperList.vue?vue&type=style&index=0&id=33635c64&lang=scss&scoped=true

// EXTERNAL MODULE: ../../../../../../../node_modules_front/5/node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(4046);
;// CONCATENATED MODULE: ./src/views/pages/exam/exampaperList.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.Z)(exampaperListvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-33635c64"]])

/* harmony default export */ var exampaperList = (__exports__);

/***/ })

}]);
//# sourceMappingURL=376.96eddc1d.js.map