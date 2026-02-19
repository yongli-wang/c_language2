package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.XuexiqiuzhuDao;
import com.cl.entity.XuexiqiuzhuEntity;
import com.cl.service.XuexiqiuzhuService;
import com.cl.entity.view.XuexiqiuzhuView;

@Service("xuexiqiuzhuService")
public class XuexiqiuzhuServiceImpl extends ServiceImpl<XuexiqiuzhuDao, XuexiqiuzhuEntity> implements XuexiqiuzhuService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<XuexiqiuzhuEntity> page = baseMapper.selectPage(new Query<XuexiqiuzhuEntity>(params).getPage(),new QueryWrapper<XuexiqiuzhuEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<XuexiqiuzhuEntity> wrapper) {
        Page<XuexiqiuzhuEntity> page = baseMapper.selectPage(new Query<XuexiqiuzhuEntity>(params).getPage(),wrapper);
        Page<XuexiqiuzhuView> pageVo = (Page<XuexiqiuzhuView>)page.convert(XuexiqiuzhuView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<XuexiqiuzhuView> selectListView(QueryWrapper<XuexiqiuzhuEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public XuexiqiuzhuView selectView(QueryWrapper<XuexiqiuzhuEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
