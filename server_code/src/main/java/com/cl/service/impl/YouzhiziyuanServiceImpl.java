package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.YouzhiziyuanDao;
import com.cl.entity.YouzhiziyuanEntity;
import com.cl.service.YouzhiziyuanService;
import com.cl.entity.view.YouzhiziyuanView;

@Service("youzhiziyuanService")
public class YouzhiziyuanServiceImpl extends ServiceImpl<YouzhiziyuanDao, YouzhiziyuanEntity> implements YouzhiziyuanService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<YouzhiziyuanEntity> page = baseMapper.selectPage(new Query<YouzhiziyuanEntity>(params).getPage(),new QueryWrapper<YouzhiziyuanEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<YouzhiziyuanEntity> wrapper) {
        Page<YouzhiziyuanEntity> page = baseMapper.selectPage(new Query<YouzhiziyuanEntity>(params).getPage(),wrapper);
        Page<YouzhiziyuanView> pageVo = (Page<YouzhiziyuanView>)page.convert(YouzhiziyuanView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<YouzhiziyuanView> selectListView(QueryWrapper<YouzhiziyuanEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public YouzhiziyuanView selectView(QueryWrapper<YouzhiziyuanEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
