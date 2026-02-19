package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.PopupRemindDao;
import com.cl.entity.PopupRemindEntity;
import com.cl.service.PopupRemindService;
import com.cl.entity.view.PopupRemindView;

@Service("popupRemindService")
public class PopupRemindServiceImpl extends ServiceImpl<PopupRemindDao, PopupRemindEntity> implements PopupRemindService {



    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<PopupRemindEntity> page = baseMapper.selectPage(new Query<PopupRemindEntity>(params).getPage(),new QueryWrapper<PopupRemindEntity>());
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, QueryWrapper<PopupRemindEntity> wrapper) {
        Page<PopupRemindEntity> page = baseMapper.selectPage(new Query<PopupRemindEntity>(params).getPage(),wrapper);
        Page<PopupRemindView> pageVo = (Page<PopupRemindView>)page.convert(PopupRemindView::new);
	    return new PageUtils(pageVo);
 	}
    
	@Override
	public List<PopupRemindView> selectListView(QueryWrapper<PopupRemindEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public PopupRemindView selectView(QueryWrapper<PopupRemindEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
