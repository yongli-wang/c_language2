package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.ForumTypeDao;
import com.cl.entity.ForumTypeEntity;
import com.cl.service.ForumTypeService;
import com.cl.entity.view.ForumTypeView;

@Service("forumTypeService")
public class ForumTypeServiceImpl extends ServiceImpl<ForumTypeDao, ForumTypeEntity> implements ForumTypeService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<ForumTypeEntity> page = baseMapper.selectPage(new Query<ForumTypeEntity>(params).getPage(),new QueryWrapper<ForumTypeEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<ForumTypeEntity> wrapper) {
        Page<ForumTypeEntity> page = baseMapper.selectPage(new Query<ForumTypeEntity>(params).getPage(),wrapper);
        Page<ForumTypeView> pageVo = (Page<ForumTypeView>)page.convert(ForumTypeView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<ForumTypeView> selectListView(QueryWrapper<ForumTypeEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public ForumTypeView selectView(QueryWrapper<ForumTypeEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
