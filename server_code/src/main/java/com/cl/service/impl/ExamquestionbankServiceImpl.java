package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.ExamquestionbankDao;
import com.cl.entity.ExamquestionbankEntity;
import com.cl.service.ExamquestionbankService;
import com.cl.entity.view.ExamquestionbankView;

@Service("examquestionbankService")
public class ExamquestionbankServiceImpl extends ServiceImpl<ExamquestionbankDao, ExamquestionbankEntity> implements ExamquestionbankService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<ExamquestionbankEntity> page = baseMapper.selectPage(new Query<ExamquestionbankEntity>(params).getPage(),new QueryWrapper<ExamquestionbankEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<ExamquestionbankEntity> wrapper) {
        Page<ExamquestionbankEntity> page = baseMapper.selectPage(new Query<ExamquestionbankEntity>(params).getPage(),wrapper);
        Page<ExamquestionbankView> pageVo = (Page<ExamquestionbankView>)page.convert(ExamquestionbankView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<ExamquestionbankView> selectListView(QueryWrapper<ExamquestionbankEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public ExamquestionbankView selectView(QueryWrapper<ExamquestionbankEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
