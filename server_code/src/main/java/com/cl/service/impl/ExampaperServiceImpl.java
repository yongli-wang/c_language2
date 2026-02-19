package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.ExampaperDao;
import com.cl.entity.ExampaperEntity;
import com.cl.service.ExampaperService;
import com.cl.entity.view.ExampaperView;

@Service("exampaperService")
public class ExampaperServiceImpl extends ServiceImpl<ExampaperDao, ExampaperEntity> implements ExampaperService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<ExampaperEntity> page = baseMapper.selectPage(new Query<ExampaperEntity>(params).getPage(),new QueryWrapper<ExampaperEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<ExampaperEntity> wrapper) {
        Page<ExampaperEntity> page = baseMapper.selectPage(new Query<ExampaperEntity>(params).getPage(),wrapper);
        Page<ExampaperView> pageVo = (Page<ExampaperView>)page.convert(ExampaperView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<ExampaperView> selectListView(QueryWrapper<ExampaperEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public ExampaperView selectView(QueryWrapper<ExampaperEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
