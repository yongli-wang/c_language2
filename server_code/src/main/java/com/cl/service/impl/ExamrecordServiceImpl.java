package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.ExamrecordDao;
import com.cl.entity.ExamrecordEntity;
import com.cl.service.ExamrecordService;
import com.cl.entity.view.ExamrecordView;

@Service("examrecordService")
public class ExamrecordServiceImpl extends ServiceImpl<ExamrecordDao, ExamrecordEntity> implements ExamrecordService {

    @Override
    public PageUtils queryPageGroupBy(Map<String, Object> params, QueryWrapper<ExamrecordEntity> wrapper) {
        Page<ExamrecordView> page =new Query<ExamrecordView>(params).getPage();
        page.setRecords(baseMapper.selectGroupBy(page,wrapper));
        PageUtils pageUtil = new PageUtils(page);
        return pageUtil;
    }

    @Override
    public PageUtils queryPageOptionsNum(Map<String, Object> params, QueryWrapper<ExamrecordEntity> wrapper) {
        Page<ExamrecordView> page =new Query<ExamrecordView>(params).getPage();
        page.setRecords(baseMapper.selectOptionsNum(page,wrapper));
        PageUtils pageUtil = new PageUtils(page);
        return pageUtil;
    }


    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<ExamrecordEntity> page = baseMapper.selectPage(new Query<ExamrecordEntity>(params).getPage(),new QueryWrapper<ExamrecordEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<ExamrecordEntity> wrapper) {
        Page<ExamrecordEntity> page = baseMapper.selectPage(new Query<ExamrecordEntity>(params).getPage(),wrapper);
        Page<ExamrecordView> pageVo = (Page<ExamrecordView>)page.convert(ExamrecordView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<ExamrecordView> selectListView(QueryWrapper<ExamrecordEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public ExamrecordView selectView(QueryWrapper<ExamrecordEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
