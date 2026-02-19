package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.ExamquestionDao;
import com.cl.entity.ExamquestionEntity;
import com.cl.service.ExamquestionService;
import com.cl.entity.view.ExamquestionView;

@Service("examquestionService")
public class ExamquestionServiceImpl extends ServiceImpl<ExamquestionDao, ExamquestionEntity> implements ExamquestionService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<ExamquestionEntity> page = baseMapper.selectPage(new Query<ExamquestionEntity>(params).getPage(),new QueryWrapper<ExamquestionEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<ExamquestionEntity> wrapper) {
        Page<ExamquestionEntity> page = baseMapper.selectPage(new Query<ExamquestionEntity>(params).getPage(),wrapper);
        Page<ExamquestionView> pageVo = (Page<ExamquestionView>)page.convert(ExamquestionView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<ExamquestionView> selectListView(QueryWrapper<ExamquestionEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public ExamquestionView selectView(QueryWrapper<ExamquestionEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
