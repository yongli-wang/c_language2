package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.ZiyuanxinxiDao;
import com.cl.entity.ZiyuanxinxiEntity;
import com.cl.service.ZiyuanxinxiService;
import com.cl.entity.view.ZiyuanxinxiView;

@Service("ziyuanxinxiService")
public class ZiyuanxinxiServiceImpl extends ServiceImpl<ZiyuanxinxiDao, ZiyuanxinxiEntity> implements ZiyuanxinxiService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<ZiyuanxinxiEntity> page = baseMapper.selectPage(new Query<ZiyuanxinxiEntity>(params).getPage(),new QueryWrapper<ZiyuanxinxiEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<ZiyuanxinxiEntity> wrapper) {
        Page<ZiyuanxinxiEntity> page = baseMapper.selectPage(new Query<ZiyuanxinxiEntity>(params).getPage(),wrapper);
        Page<ZiyuanxinxiView> pageVo = (Page<ZiyuanxinxiView>)page.convert(ZiyuanxinxiView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<ZiyuanxinxiView> selectListView(QueryWrapper<ZiyuanxinxiEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public ZiyuanxinxiView selectView(QueryWrapper<ZiyuanxinxiEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}

    @Override
    public List<Map<String, Object>> selectValue(Map<String, Object> params, QueryWrapper<ZiyuanxinxiEntity> wrapper) {
        return baseMapper.selectValue(params, wrapper);
    }

    @Override
    public List<Map<String, Object>> selectTimeStatValue(Map<String, Object> params, QueryWrapper<ZiyuanxinxiEntity> wrapper) {
        return baseMapper.selectTimeStatValue(params, wrapper);
    }

    @Override
    public List<Map<String, Object>> selectGroup(Map<String, Object> params, QueryWrapper<ZiyuanxinxiEntity> wrapper) {
        return baseMapper.selectGroup(params, wrapper);
    }




}
