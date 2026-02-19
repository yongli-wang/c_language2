package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.SensitiveWordDao;
import com.cl.entity.SensitiveWordEntity;
import com.cl.service.SensitiveWordService;
import com.cl.entity.view.SensitiveWordView;

@Service("sensitiveWordService")
public class SensitiveWordServiceImpl extends ServiceImpl<SensitiveWordDao, SensitiveWordEntity> implements SensitiveWordService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<SensitiveWordEntity> page = baseMapper.selectPage(new Query<SensitiveWordEntity>(params).getPage(),new QueryWrapper<SensitiveWordEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<SensitiveWordEntity> wrapper) {
        Page<SensitiveWordEntity> page = baseMapper.selectPage(new Query<SensitiveWordEntity>(params).getPage(),wrapper);
        Page<SensitiveWordView> pageVo = (Page<SensitiveWordView>)page.convert(SensitiveWordView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<SensitiveWordView> selectListView(QueryWrapper<SensitiveWordEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public SensitiveWordView selectView(QueryWrapper<SensitiveWordEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
