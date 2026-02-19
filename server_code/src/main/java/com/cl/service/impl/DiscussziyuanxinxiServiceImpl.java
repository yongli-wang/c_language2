package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.DiscussziyuanxinxiDao;
import com.cl.entity.DiscussziyuanxinxiEntity;
import com.cl.service.DiscussziyuanxinxiService;
import com.cl.entity.view.DiscussziyuanxinxiView;

@Service("discussziyuanxinxiService")
public class DiscussziyuanxinxiServiceImpl extends ServiceImpl<DiscussziyuanxinxiDao, DiscussziyuanxinxiEntity> implements DiscussziyuanxinxiService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<DiscussziyuanxinxiEntity> page = baseMapper.selectPage(new Query<DiscussziyuanxinxiEntity>(params).getPage(),new QueryWrapper<DiscussziyuanxinxiEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<DiscussziyuanxinxiEntity> wrapper) {
        Page<DiscussziyuanxinxiEntity> page = baseMapper.selectPage(new Query<DiscussziyuanxinxiEntity>(params).getPage(),wrapper);
        Page<DiscussziyuanxinxiView> pageVo = (Page<DiscussziyuanxinxiView>)page.convert(DiscussziyuanxinxiView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<DiscussziyuanxinxiView> selectListView(QueryWrapper<DiscussziyuanxinxiEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public DiscussziyuanxinxiView selectView(QueryWrapper<DiscussziyuanxinxiEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
