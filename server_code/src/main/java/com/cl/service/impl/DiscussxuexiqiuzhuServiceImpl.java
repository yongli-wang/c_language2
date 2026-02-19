package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.DiscussxuexiqiuzhuDao;
import com.cl.entity.DiscussxuexiqiuzhuEntity;
import com.cl.service.DiscussxuexiqiuzhuService;
import com.cl.entity.view.DiscussxuexiqiuzhuView;

@Service("discussxuexiqiuzhuService")
public class DiscussxuexiqiuzhuServiceImpl extends ServiceImpl<DiscussxuexiqiuzhuDao, DiscussxuexiqiuzhuEntity> implements DiscussxuexiqiuzhuService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<DiscussxuexiqiuzhuEntity> page = baseMapper.selectPage(new Query<DiscussxuexiqiuzhuEntity>(params).getPage(),new QueryWrapper<DiscussxuexiqiuzhuEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<DiscussxuexiqiuzhuEntity> wrapper) {
        Page<DiscussxuexiqiuzhuEntity> page = baseMapper.selectPage(new Query<DiscussxuexiqiuzhuEntity>(params).getPage(),wrapper);
        Page<DiscussxuexiqiuzhuView> pageVo = (Page<DiscussxuexiqiuzhuView>)page.convert(DiscussxuexiqiuzhuView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<DiscussxuexiqiuzhuView> selectListView(QueryWrapper<DiscussxuexiqiuzhuEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public DiscussxuexiqiuzhuView selectView(QueryWrapper<DiscussxuexiqiuzhuEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
