package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.FenleiDao;
import com.cl.entity.FenleiEntity;
import com.cl.service.FenleiService;
import com.cl.entity.view.FenleiView;

@Service("fenleiService")
public class FenleiServiceImpl extends ServiceImpl<FenleiDao, FenleiEntity> implements FenleiService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<FenleiEntity> page = baseMapper.selectPage(new Query<FenleiEntity>(params).getPage(),new QueryWrapper<FenleiEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<FenleiEntity> wrapper) {
        Page<FenleiEntity> page = baseMapper.selectPage(new Query<FenleiEntity>(params).getPage(),wrapper);
        Page<FenleiView> pageVo = (Page<FenleiView>)page.convert(FenleiView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<FenleiView> selectListView(QueryWrapper<FenleiEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public FenleiView selectView(QueryWrapper<FenleiEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}

    @Override
    public List<Map<String, Object>> selectValue(Map<String, Object> params, QueryWrapper<FenleiEntity> wrapper) {
        return baseMapper.selectValue(params, wrapper);
    }

    @Override
    public List<Map<String, Object>> selectTimeStatValue(Map<String, Object> params, QueryWrapper<FenleiEntity> wrapper) {
        return baseMapper.selectTimeStatValue(params, wrapper);
    }

    @Override
    public List<Map<String, Object>> selectGroup(Map<String, Object> params, QueryWrapper<FenleiEntity> wrapper) {
        return baseMapper.selectGroup(params, wrapper);
    }




}
